import {types} from '@putout/babel';
import {createTypeChecker} from '@putout/type-checker';
import {isInsideCall} from '#is';
import {maybeParens} from '#maybe-parens';
import {isConcatenation} from '#is-concatenation';
import {hasBinaryComments} from '../binary-expression/operand-comments.js';
import {isLooksLikeChain} from '../member-expression/is-looks-like-chain/index.js';
import {
    isTrailingCommentArg,
    isSameLineArg,
    isCommentArg,
} from './comments.js';

const isArgAfterCallee = (args, callee) => (arg, i) => startsAfter(arg, args[i - 1] || callee);

const isLast = (arg) => {
    const {length} = arg.parentPath.node.arguments;
    const n = length - 1;
    
    return arg.__putout_printer_index === n;
};

const getFirstArg = (fn) => (path) => fn(path.get('arguments.0'));

const getMaxArgsInOneLine = (path, {maxArgsInOneLine}) => maxArgsInOneLine;
const firstArgIsArray = (path) => isArrayExpression(path.node?.arguments?.[0]);

const isMaxArgs = createTypeChecker([
    ['-', firstArgIsArray],
    ['+: node.arguments.length', '>=', getMaxArgsInOneLine],
]);

const {
    isIdentifier,
    isArrayExpression,
    isMemberExpression,
    isCallExpression,
} = types;

const {isArray} = Array;

const parseArgs = (path) => {
    const argsPath = path.get('arguments');
    
    if (!isArray(argsPath))
        return [];
    
    return argsPath;
};

const isCommentOrGapArg = createTypeChecker([
    ['+', isCommentArg],
    ['+', hasBinaryComments],
]);

const hasCommentArg = (path) => parseArgs(path).some(isCommentOrGapArg);

const isMemberCallee = createTypeChecker([
    '-: -> !CallExpression',
    '-: node.callee -> !MemberExpression',
    '+: node.callee.object -> CallExpression',
]);

const callWithSomeArg = (fn) => (path) => parseArgs(path).some(fn);

const isSoleCallArg = (path) => {
    const args = parseArgs(path);
    
    return args.length === 1 && isCallExpression(args[0].node);
};

const isSoleConditionalOfObjects = createTypeChecker([
    ['-: node.arguments.length', '!=', 1],
    ['-: node.arguments.0 -> !ConditionalExpression'],
    ['+: node.arguments.0.consequent -> ObjectExpression'],
]);

const isSoleArrowOfObject = createTypeChecker([
    ['-: node.arguments.length', '!=', 1],
    ['-: node.arguments.0 -> !ArrowFunctionExpression'],
    ['+: node.arguments.0.body -> ObjectExpression'],
]);

const isIndentableArg = createTypeChecker([
    ['+', isSoleArrowOfObject],
    ['+', isSoleCallArg],
    ['+', isSoleConditionalOfObjects],
]);

const isCalleeChainLink = (path) => {
    const callee = path.get('callee');
    
    if (!isIndentableArg(path))
        return false;
    
    return isMemberExpression(callee.node) && isLooksLikeChain(callee);
};

const startsAfter = (node, prev) => node.loc?.start.line > prev.loc?.end.line;

const isEachArgOnOwnLine = ({node}) => {
    const {callee} = node;
    const args = node.arguments || [];
    
    if (args.length < 2)
        return false;
    
    return args.every(isArgAfterCallee(args, callee));
};

const isMultiline = createTypeChecker([
    ['+', isEachArgOnOwnLine],
    ['+', callWithSomeArg(isMemberCallee)],
    ['+', callWithSomeArg(isConcatenation)],
    ['-: -> !', tooLong],
    ['+', isInsideCall],
]);

export const CallExpression = maybeParens((path, printer, semantics) => {
    const {print, maybe} = printer;
    
    print('__callee');
    print('__typeArguments');
    maybe.print(path.node.optional, '?.');
    
    print('(');
    
    printArgs(path, printer, semantics);
    
    print(')');
});

export const OptionalCallExpression = CallExpression;

const isFilledArray = createTypeChecker([
    '-: -> !ArrayExpression',
    '+: node.elements.length -> +',
]);

const isFirstArg = (arg) => !arg.__putout_printer_index;

const isSpaceBeforeFilledArray = createTypeChecker([
    ['-', isFirstArg],
    ['-: -> !', isFilledArray],
    ['+: parentPath', isMultiline],
]);

const isSpaceBeforeArg = createTypeChecker([
    ['+', isSpaceBeforeFilledArray],
    ['-: parentPath -> !', isMaxArgs],
    ['+: -> ArrayExpression'],
]);

const isBreaklineBeforeArg = createTypeChecker([
    ['-', isFilledArray],
    ['+: parentPath', hasCommentArg],
    ['+: parentPath', isMaxArgs],
    ['+', isMemberCallee],
    ['+', isConcatenation],
    ['-: parentPath -> !', isMultiline],
    ['+: parentPath.node.arguments.length', '>', 1],
]);

const isCommaAfterArg = createTypeChecker([
    ['-', isTrailingCommentArg],
    ['+: -> !', isLast],
    ['+: parentPath', hasCommentArg],
    ['+', isMemberCallee],
    ['+', isConcatenation],
    ['+: parentPath', isMaxArgs],
    ['-: parentPath.node.arguments.length', '<=', 1],
    ['+: parentPath', isMultiline],
]);

const isBreaklineAfterAllArgs = createTypeChecker([
    ['+', isMaxArgs],
    ['+', hasCommentArg],
    ['+', callWithSomeArg(isConcatenation)],
    ['-: -> !', isMultiline],
    ['+: node.arguments.length', '>', 1],
    ['+', getFirstArg(isMemberCallee)],
]);

const isSpaceAfterArg = createTypeChecker([
    ['-: parentPath', hasCommentArg],
    ['-: ->', isLast],
    ['-: parentPath', isMaxArgs],
    ['+: parentPath -> !', isMultiline],
]);

const isIndent = createTypeChecker([
    isMaxArgs,
    isMultiline,
    hasCommentArg,
    isCalleeChainLink,
]);

function printArgs(path, printer, semantics) {
    const {indent, print} = printer;
    const args = parseArgs(path);
    
    if (isIndent(path, semantics))
        indent.inc();
    
    for (const [i, arg] of args.entries()) {
        arg.__putout_printer_index = i;
        
        if (isSameLineArg(arg)) {
            print.space();
            print(`//${arg.node.leadingComments[0].value}`);
        }
        
        if (isSpaceBeforeArg(arg, semantics))
            print.space();
        
        if (isBreaklineBeforeArg(arg, semantics))
            print.breakline();
        
        print(arg);
        
        if (isCommaAfterArg(arg, semantics))
            print(',');
        
        if (isSpaceAfterArg(arg, semantics))
            print.space();
    }
    
    if (isIndent(path, semantics))
        indent.dec();
    
    if (isBreaklineAfterAllArgs(path, semantics))
        print.breakline();
}

function tooLong(path) {
    const args = parseArgs(path);
    
    for (const arg of args) {
        if (isIdentifier(arg) && arg.node.name.length > 10)
            return true;
    }
    
    return false;
}
