import {types} from '@putout/babel';
import {createTypeChecker} from '#type-checker';

const {isBinaryExpression} = types;

const isStringLike = createTypeChecker([
    '+: -> StringLiteral',
    '+: -> TemplateLiteral',
]);

export const hasStringOperand = (node) => {
    if (isStringLike(node))
        return true;
    
    if (!isBinaryExpression(node) || node.operator !== '+')
        return false;
    
    return hasStringOperand(node.left) || hasStringOperand(node.right);
};
