import {createTypeChecker} from '@putout/type-checker';
import {isTypeOperandParens} from './is-type-operand-parens.js';

const isHead = ({key}) => /^(callee|object|superClass|tag)$/.test(key);

const isLooseOperand = createTypeChecker([
    '+: -> ArrowFunctionExpression',
    '+: -> BinaryExpression',
    '+: -> ConditionalExpression',
    '+: -> LogicalExpression',
    '+: -> YieldExpression',
]);

const isPrefix = createTypeChecker([
    '+: -> AwaitExpression',
    '+: -> UnaryExpression',
]);

const isRightExponentiation = createTypeChecker([
    ['-: key', '!=', 'right'],
    ['+: node.operator', '=', '**'],
]);

const isPrefixBase = createTypeChecker([
    ['-: key', '!=', 'left'],
    ['+', isPrefix],
]);

const isExponentiationOperand = createTypeChecker([
    ['-: parentPath -> !BinaryExpression'],
    ['-: parentPath.node.operator', '!=', '**'],
    ['-', isRightExponentiation],
    ['+', isLooseOperand],
    ['+', isPrefixBase],
]);

const isTightBinary = createTypeChecker([
    ['-: -> !BinaryExpression'],
    ['+: parentPath -> UnaryExpression'],
    ['+: parentPath -> AwaitExpression'],
    ['+', isHead],
]);

export const isRequiredParens = createTypeChecker([
    ['+', isExponentiationOperand],
    ['+', isTightBinary],
    ['+', isTypeOperandParens],
]);
