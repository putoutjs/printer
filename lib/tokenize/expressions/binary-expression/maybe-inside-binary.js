import {types} from '@putout/babel';
import {createTypeChecker} from '@putout/type-checker';
import {isInsideArray} from '#is';
import {hasStringOperand} from './has-string-operand.js';

const {isBinaryExpression} = types;

const isInsideBinary = createTypeChecker([
    '+: parentPath -> BinaryExpression',
    '+: parentPath -> CallExpression',
    '+: parentPath -> NewExpression',
]);

const isAssignmentLikeParent = createTypeChecker([
    '+: parentPath -> VariableDeclarator',
    '+: parentPath -> AssignmentExpression',
]);

const skipsBreaklineAfterOperator = createTypeChecker([
    ['-: -> !', isAssignmentLikeParent],
    ['+: node', hasStringOperand],
    ['+: -> BinaryExpression'],
]);

export const maybeInsideBinary = (fn) => (path, printer, semantics) => {
    const {indent, print} = printer;
    const insideBinary = isInsideBinary(path);
    
    const skipsBreakline = !insideBinary && skipsBreaklineAfterOperator(path);
    const isLeftOnSameLevel = skipsBreakline || isInsideArray(path);
    const isIndentAfterLeft = !insideBinary && isLeftOnSameLevel && !isBinaryExpression(path.node.left);
    
    if (!insideBinary && !isIndentAfterLeft)
        indent.inc();
    
    if (!insideBinary && !skipsBreakline)
        print.breakline();
    
    fn(path, printer, {
        ...semantics,
        isIndentAfterLeft,
    });
    
    if (!insideBinary)
        indent.dec();
};
