import {createTypeChecker} from '#type-checker';
import {hasStringOperand} from './has-string-operand.js';

const isPlus = (a) => a === '+';

export const isConcatenation = createTypeChecker([
    ['-: parentPath -> ReturnStatement'],
    ['-: node.operator -> !', isPlus],
    ['-: node.loc', isSameLine],
    ['+: -> BinaryExpression'],
]);

export const isStringConcatenation = createTypeChecker([
    ['-: -> !', isConcatenation],
    ['-: node -> !', hasStringOperand],
    ['+: -> BinaryExpression'],
]);

function isSameLine(loc) {
    const startLine = loc?.start.line;
    const endLine = loc?.end.line;
    
    return startLine === endLine;
}
