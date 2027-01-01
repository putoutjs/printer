import {createTypeChecker} from '@putout/type-checker';

const isWideType = createTypeChecker([
    '+: -> TSUnionType',
    '+: -> TSIntersectionType',
    '+: -> TSFunctionType',
    '+: -> TSConstructorType',
    '+: -> TSConditionalType',
]);

const isPrefixType = createTypeChecker([
    '+: -> TSTypeOperator',
    '+: -> TSInferType',
]);

const isPostfixOperand = createTypeChecker([
    ['+: parentPath -> TSArrayType'],
    ['+: parentPath -> TSOptionalType'],
    ['-: parentPath -> !TSIndexedAccessType'],
    ['+: key', '=', 'objectType'],
]);

const isPrefixOperand = createTypeChecker([
    '+: parentPath -> TSTypeOperator',
]);

const isWideOperand = createTypeChecker([
    ['-: -> !', isWideType],
    ['+', isPostfixOperand],
    ['+', isPrefixOperand],
]);

const isPrefixTypeOperand = createTypeChecker([
    ['-: -> !', isPrefixType],
    ['+', isPostfixOperand],
]);

export const isTypeOperandParens = createTypeChecker([
    ['+', isWideOperand],
    ['+', isPrefixTypeOperand],
]);
