import {createTypeChecker} from '#type-checker';
import {isKeywordArgumentWithLine} from '../../comments/comments-printer/argument-comments.js';

const isKey = (name) => ({key}) => key === name;
const isExponentiation = ({node}) => node.operator === '**';
const isInsideExponentiation = ({parentPath}) => isExponentiation(parentPath);

export const isExponentiationOperand = createTypeChecker([
    ['-: parentPath -> !BinaryExpression'],
    ['+', isInsideExponentiation],
]);

export const isExponentiationBase = createTypeChecker([
    ['-: -> !', isKey('left')],
    ['+', isExponentiationOperand],
]);

const isLowerOperand = createTypeChecker([
    ['-', isExponentiation],
    ['+', isExponentiationOperand],
]);

const isObject = createTypeChecker([
    ['-: -> !', isKey('object')],
    ['+: parentPath -> MemberExpression'],
    ['+: parentPath -> OptionalMemberExpression'],
]);

export const condition = createTypeChecker([
    ['-', isKeywordArgumentWithLine],
    ['+: parentPath -> UnaryExpression'],
    ['+: parentPath -> AwaitExpression'],
    ['+', isObject],
    ['+', isExponentiationBase],
    ['+', isLowerOperand],
]);
