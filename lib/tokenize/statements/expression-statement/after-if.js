import {types} from '@putout/babel';
import {createTypeChecker} from '@putout/type-checker';
import {
    hasTrailingComment,
    isInsideBlock,
    isInsideReturn,
    isLast,
    isNext,
    isParentLast,
    satisfy,
    exists,
    isCoupleLines,
} from '#is';

const {
    isCallExpression,
    isExpressionStatement,
    isStatement,
} = types;

const isNotLastOrParentLast = createTypeChecker([
    ['-', isLast],
    ['+: -> !', isParentLast],
]);

const isNextUp = (path) => path.findParent(isNext);

const isTopParentLast = createTypeChecker([
    ['-: parentPath -> !IfStatement'],
    ['-: parentPath.parentPath -> !IfStatement'],
    ['-: parentPath.parentPath.parentPath -> !IfStatement'],
    ['+: parentPath.parentPath.parentPath', isLast],
]);

const satisfyAfter = satisfy([
    isNotLastOrParentLast,
    isInsideBlock,
    isNext,
    isNextUp,
]);

const isPathIsConsequent = ({node, parentPath}) => node !== parentPath.node.consequent;

const isBeforeElse = createTypeChecker([
    ['-: parentPath -> !IfStatement'],
    ['-', isPathIsConsequent],
    ['+: parentPath.node.alternate -> +'],
]);

const isNextCallWithLeadingComments = (path) => {
    const next = path.getNextSibling();
    
    if (!exists(next))
        return false;
    
    if (!path.node.trailingComments)
        return false;
    
    if (isStatement(next) && isCoupleLines(path))
        return true;
    
    if (!isExpressionStatement(next))
        return false;
    
    const {expression} = path.node;
    
    if (isCallExpression(expression))
        return true;
    
    const nextExpression = next.get('expression');
    
    return isCallExpression(nextExpression);
};

const isAssignWithTrailingComments = createTypeChecker([
    ['-: node.expression -> !AssignmentExpression'],
    ['+', hasTrailingComment],
]);

export const afterIf = createTypeChecker([
    ['-', isInsideReturn],
    ['-', isTopParentLast],
    ['+', isNextCallWithLeadingComments],
    ['+', isAssignWithTrailingComments],
    ['-: node.trailingComments.length -> +'],
    ['+', satisfyAfter],
    ['+', isBeforeElse],
]);
