import {createTypeChecker} from '#type-checker';
import {hasStringOperand} from './has-string-operand.js';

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
    
    if (!insideBinary) {
        indent.inc();
        
        if (!skipsBreaklineAfterOperator(path))
            print.breakline();
    }
    
    fn(path, printer, semantics);
    
    if (!insideBinary)
        indent.dec();
};
