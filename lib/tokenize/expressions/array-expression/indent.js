import {types} from '@putout/babel';
import {createTypeChecker} from '#type-checker';
import {
    isInsideArray,
    isInsideCall,
    isStringAndArray,
    isOnNextLineOfParent,
} from '#is';
import {
    isMultilineOption,
    isNeedsToHideIndentOption,
} from './is.js';

const {
    isStringLiteral,
    isArrayExpression,
    isObjectExpression,
    isTemplateLiteral,
    isBooleanLiteral,
} = types;

const isTwoLongStrings = (path) => {
    const [a, b] = path.node.elements;
    const LONG_STRING = 20;
    
    if (!isStringLiteral(a) || !isStringLiteral(b))
        return false;
    
    return a.value.length > LONG_STRING;
};

const isAllStrings = (path) => {
    const stringsCount = path.node.elements.filter(isStringLiteral).length;
    return path.node.elements.length === stringsCount;
};

const isTwoLongStringsInsideArray = createTypeChecker([
    ['-: parentPath.parentPath -> ObjectProperty'],
    ['-: node.elements.0 -> !StringLiteral'],
    ['-: parentPath -> !ArrayExpression'],
    ['-: parentPath.node.elements.length', '=', 2],
    ['+', isAllStrings],
]);

const isInsideCallLoop = createTypeChecker([
    ['-: -> !', isInsideCall],
    ['+: parentPath.parentPath -> ForOfStatement'],
]);

const isStringAndObject = (path) => {
    const {elements} = path.node;
    const first = elements.at(0);
    const last = elements.at(-1);
    
    if (first?.loc?.start.line > path.node.loc?.start.line)
        return false;
    
    return isStringLiteral(first) && isObjectExpression(last);
};

const isBooleanAndObject = (path) => {
    const [a, b] = path.node.elements;
    return isBooleanLiteral(a) && isObjectExpression(b);
};

const isObjectAfterString = (path) => {
    const [first, second] = path.node.elements;
    
    if (!first || !second)
        return false;
    
    if (!isObjectExpression(second))
        return false;
    
    if (isStringLiteral(first))
        return true;
    
    return isTemplateLiteral(first);
};

export const isIncreaseIndent = createTypeChecker([
    ['-: node.elements.length -> -'],
    ['+', isBooleanAndObject],
    ['-', isInsideCallLoop],
    ['+: node.elements.0 -> ObjectExpression'],
    ['-: node.elements.1 -> SpreadElement'],
    ['+', isStringAndObject],
]);

const isArrayOnOwnLine = createTypeChecker([
    ['-: parentPath -> !ArrayExpression'],
    ['+', isOnNextLineOfParent],
]);

export const isIndentElement = createTypeChecker([
    ['+', isArrayOnOwnLine],
    ['-', isArrayInsideArray],
    ['-', isObjectAfterString],
    ['+: -> !', isTwoLongStrings],
    ['+: -> !', isInsideArray],
]);

export const isNeedIndent = createTypeChecker([
    ['+', isTwoLongStringsInsideArray],
    ['-: -> !', isIndentElement],
    ['+: -> !', isIncreaseIndent],
]);

export function isArrayInsideArray(path) {
    if (!path.isArrayExpression() || !path.parentPath.isArrayExpression())
        return false;
    
    const parentElements = path.parentPath.node.elements;
    const parentHasArrays = parentElements.filter(isArrayExpression).length;
    const lastNotArray = !isArrayExpression(parentElements.at(-1));
    
    if (parentHasArrays && lastNotArray)
        return false;
    
    const {length} = parentElements;
    
    return length <= 3 && length !== 1;
}

export const isHideIndent = createTypeChecker([
    ['-: -> !', isInsideArray],
    ['-: parentPath -> !', isStringAndArray],
    ['-', isOnNextLineOfParent],
    ['+: parentPath.node.elements.length', '=', 2],
]);

const isLastElementObjectExpression = ({node}) => isObjectExpression(node.elements.at(-1));

export const isSecondIndent = createTypeChecker([
    ['-: -> !', isMultilineOption],
    ['+', isNeedsToHideIndentOption],
    ['+: -> !', isLastElementObjectExpression],
]);

export function maybeAdditionalIndent(path, printer, semantics, options) {
    const {maybe, indent} = printer;
    const {multiline} = options;
    const needsToHideIndent = isHideIndent(path);
    
    const needsToMakeSecondIndent = isSecondIndent(path, {
        multiline,
        needsToHideIndent,
    });
    
    if (needsToMakeSecondIndent) {
        maybe.indent.dec(needsToHideIndent);
        indent();
        maybe.indent.inc(needsToHideIndent);
    }
}
