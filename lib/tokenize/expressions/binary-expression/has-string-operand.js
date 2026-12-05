import {types} from '@putout/babel';

const {
    isStringLiteral,
    isTemplateLiteral,
    isBinaryExpression,
} = types;

const isStringLike = (node) => isStringLiteral(node) || isTemplateLiteral(node);

export const hasStringOperand = (node) => {
    if (isStringLike(node))
        return true;
    
    if (!isBinaryExpression(node) || node.operator !== '+')
        return false;
    
    return hasStringOperand(node.left) || hasStringOperand(node.right);
};
