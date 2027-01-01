import {types} from '@putout/babel';
import {createTypeChecker} from '@putout/type-checker';
import {parseComments} from '#comments';
import {maybeParens} from '#maybe-parens';
import {
    isCoupleLines,
    isForOf,
    isIf,
    hasLeadingComment,
    isInsideCall,
    hasTrailingComment,
    isOnNextLineOfParent,
} from '#is';
import {isParens} from './parens.js';
import {isInsideTuple} from './is-inside-tuple.js';
import {isLooksLikeChain} from '../member-expression/is-looks-like-chain/index.js';
import {isCommaAfterSpread} from './comma.js';
import {isMultilineOption} from '../array-expression/is.js';
import {isLinebreakAfterProperty} from './linebreak.js';
import {isNewlineAfterProperty} from './newline.js';

const {isMemberExpression} = types;
const isLastArg = (path) => {
    const {parentPath} = path;
    return path === parentPath.get('arguments').at(-1);
};

const notLastArgInsideCall = createTypeChecker([
    ['-: parentPath -> !CallExpression'],
    ['-', isCoupleLines],
    ['+: -> !', isLastArg],
]);

const isSpreadBeforeProperty = (path) => path.isSpreadElement() && path.node !== path.parentPath.node.properties.at(-1);
const hasNoProperties = (path) => !path.node.properties.length;
const hasValue = (path) => path.node.properties[0].value;

const callWithCallee = (fn) => (a) => fn(a.get('callee'));

const isMemberExpressionCallee = createTypeChecker([
    ['-: parentPath -> !CallExpression'],
    ['-: parentPath -> !', callWithCallee(isMemberExpression)],
    ['+: parentPath', callWithCallee(isLooksLikeChain)],
]);

const isInsideNestedArrayCall = createTypeChecker([
    ['+', isInsideTuple],
    ['-: parentPath -> !ArrayExpression'],
    ['-: parentPath.parentPath -> !ArrayExpression'],
    ['-: parentPath ->', isOnNextLineOfParent],
    ['+: parentPath.parentPath', isInsideCall],
]);

const isInsideTupleLike = createTypeChecker([
    ['+', isInsideTuple],
    ['+: parentPath.parentPath.node.elements.0 -> StringLiteral'],
]);

export const isMultiline = createTypeChecker([
    ['-', hasNoProperties],
    ['-: parentPath -> ForOfStatement'],
    ['-', notLastArgInsideCall],
    ['-', isForOf],
    ['-', isIf],
    ['+: node.properties.0 -> SpreadElement'],
    ['+', isCoupleLines],
    ['+', hasValue],
]);

const isIndentBeforeProperty = createTypeChecker([
    ['-: -> !', isMultilineOption],
    ['+: -> !', hasLeadingComment],
]);

export const ObjectExpression = maybeParens({
    checkParens: false,
    condition: isParens,
    print: (path, printer, semantics) => {
        const {trailingComma} = semantics;
        const {
            print,
            maybe,
            indent,
        } = printer;
        
        const insideNestedArrayCall = isInsideNestedArrayCall(path);
        
        maybe.indent.inc(!insideNestedArrayCall);
        
        const properties = path.get('properties');
        
        const multiline = isMultiline(path, semantics);
        
        print('{');
        parseComments(path, printer, semantics);
        maybe.print.newline(multiline);
        
        const memberCallee = isMemberExpressionCallee(path);
        maybe.indent.inc(memberCallee);
        
        for (const property of properties) {
            if (isIndentBeforeProperty(property, {multiline}))
                indent();
            
            print(property);
            
            if (property.isObjectMethod())
                continue;
            
            if (hasTrailingComment(property))
                continue;
            
            maybe.print(isCommaAfterSpread(property, {
                multiline,
                trailingComma,
            }), ',');
            
            maybe.print.space(!multiline && isSpreadBeforeProperty(property));
            
            if (isNewlineAfterProperty(property, {multiline}))
                print.newline();
            
            if (isLinebreakAfterProperty(property))
                print.linebreak();
        }
        
        indent.dec();
        
        if (isIndentBeforeClosingCurlyBrace(path, {multiline}))
            indent();
        
        if (insideNestedArrayCall)
            indent.inc();
        
        print('}');
        
        maybe.indent.dec(memberCallee);
    },
});

const isIndentBeforeClosingCurlyBrace = createTypeChecker([
    ['-', hasNoProperties],
    ['+', isInsideTupleLike],
    ['-: -> !', isMultilineOption],
    ['+: -> !', isInsideNestedArrayCall],
]);
