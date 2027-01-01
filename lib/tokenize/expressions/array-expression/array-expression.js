import {types} from '@putout/babel';
import {createTypeChecker} from '@putout/type-checker';
import {parseComments} from '#comments';
import {callWithNext, callWithPrev} from '#is';
import {
    isIndentBeforeElement,
    isMultiLine,
} from './newline.js';
import {
    isNeedIndent,
    maybeAdditionalIndent,
} from './indent.js';
import {isLooksLikeChain} from '../member-expression/is-looks-like-chain/index.js';
import {beforeIf} from './before-if.js';
import {afterIf} from './after-if.js';
import {
    isCommaAfterElement,
    isNewlineAfterComma,
    isSpaceAfterComa,
} from './comma.js';
import {
    isSameLineArg,
    hasInnerLineComment,
} from '../call-expression/comments.js';
import {isBreaklineBeforeClosingSquareBrace} from './breakline.js';

const {isObjectExpression} = types;

const isNextObject = ({node}) => isObjectExpression(node);

const isTupleWithCall = createTypeChecker([
    ['-: node.elements.length', '!=', 2],
    ['-: node.elements.0 -> !StringLiteral'],
    ['+: node.elements.1 -> CallExpression'],
]);

const isTupleWithIdentifierAndCall = createTypeChecker([
    ['-: node.elements.length', '!=', 2],
    ['-: node.elements.0 -> !Identifier'],
    ['+: node.elements.1 -> CallExpression'],
]);

const isTupleWithMiddleObject = createTypeChecker([
    ['-: node.elements.length', '!=', 3],
    ['-: node.elements.0 -> !StringLiteral'],
    ['+: node.elements.1 -> ObjectExpression'],
]);

const isTupleWithMemberAndObject = createTypeChecker([
    ['-: node.elements.length', '!=', 2],
    ['-: node.elements.0 -> !MemberExpression'],
    ['+: node.elements.1 -> ObjectExpression'],
]);

const isTupleWithArrayOfObjects = createTypeChecker([
    ['-: parentPath -> CallExpression'],
    ['-: node.elements.length', '!=', 2],
    ['-: node.elements.0 -> !StringLiteral'],
    ['-: node.elements.1 -> !ArrayExpression'],
    ['+: node.elements.1.elements.0 -> ObjectExpression'],
]);

const callWithLast = (fn) => (path) => fn(
    path.get('elements').at(-1),
);

const callWithCallee = (fn) => (path) => fn(path.get('callee'));

const isChainCall = createTypeChecker([
    ['-: -> !CallExpression'],
    ['-: node.callee -> !MemberExpression'],
    ['+', callWithCallee(isLooksLikeChain)],
]);

const isEndsWithChain = createTypeChecker([
    ['-: node.elements.length -> -'],
    ['+', callWithLast(isChainCall)],
]);

const isInlineTuple = createTypeChecker([
    ['+', isEndsWithChain],
    ['+', isTupleWithCall],
    ['+', isTupleWithIdentifierAndCall],
    ['+', isTupleWithMiddleObject],
    ['+', isTupleWithMemberAndObject],
    ['+', isTupleWithArrayOfObjects],
]);

export const ArrayExpression = {
    beforeIf,
    before(path, {print}) {
        print.breakline();
    },
    print(path, printer, semantics) {
        const {
            print,
            maybe,
            indent,
        } = printer;
        
        const {
            maxElementsInOneLine,
            trailingComma,
            maxElementLengthInOneLine,
        } = semantics;
        
        const needIndentByPath = isNeedIndent(path);
        
        const multiline = isMultiLine(path, {
            maxElementsInOneLine,
            maxElementLengthInOneLine,
        });
        
        const elements = path.get('elements');
        const needIndent = needIndentByPath && (multiline || !isInlineTuple(path));
        
        print('[');
        maybe.indent.inc(needIndent);
        parseComments(path, printer, semantics);
        
        const hasInner = semantics.comments && hasInnerLineComment(path);
        maybe.print.newline(multiline && !hasInner);
        
        const n = elements.length - 1;
        
        for (const [index, element] of elements.entries()) {
            const isLast = index === n;
            const needsIndentBeforeElement = isIndentBeforeElement(element, {
                multiline,
            });
            
            const isNewline = isNewlineBeforeElement(element);
            
            if (isNewline)
                maybe.print.newline(multiline);
            
            maybe.print.space(isNewline && !multiline);
            
            const isAfterObject = isObjectExpression(elements[index - 1]?.node) && !isNewline;
            
            if (needsIndentBeforeElement && !isAfterObject)
                indent();
            
            print(element);
            
            maybe.print(isCommaAfterElement(path, {
                trailingComma,
                isLast,
                needsIndentBeforeElement,
                element,
            }), ',');
            
            const next = elements[index + 1];
            const sameLineNext = next && isSameLineArg(next);
            
            if (sameLineNext) {
                print.space();
                print(`//${next.node.leadingComments[0].value}`);
            }
            
            if (sameLineNext && isNextObject(next)) {
                print.newline();
                continue;
            }
            
            if (isNewlineAfterComma(element, {multiline})) {
                print.newline();
                continue;
            }
            
            if (isSpaceAfterComa(element, {isLast}))
                print.space();
        }
        
        maybe.indent.dec(needIndent);
        maybeAdditionalIndent(path, printer, semantics, {
            multiline,
        });
        
        if (isBreaklineBeforeClosingSquareBrace(path))
            print.breakline();
        
        maybe.indent(hasInner && !elements.length);
        print(']');
    },
    afterIf,
    after(path, {print, indent}) {
        indent.dec();
        print.breakline();
        indent.inc();
    },
};

const isSimple = createTypeChecker([
    '-: -> SpreadElement',
    '-: -> Identifier',
    '+: -> !CallExpression',
]);

const isNewlineBeforeElement = createTypeChecker([
    ['-', isSimple],
    ['-', callWithNext(isObjectExpression)],
    ['+', callWithPrev(isObjectExpression)],
]);
