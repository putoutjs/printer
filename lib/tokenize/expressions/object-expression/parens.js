import {types} from '@putout/babel';
import {createTypeChecker} from '@putout/type-checker';
import {
    isInsideExpression,
    callWithParent,
} from '#is';

const {
    isAssignmentExpression,
    isArrowFunctionExpression,
} = types;

export const isParens = createTypeChecker([
    ['-', callWithParent(isAssignmentExpression)],
    ['+', callWithParent(isArrowFunctionExpression)],
    ['+', isStatementStart],
]);

const leftSide = {
    MemberExpression: 'object',
    OptionalMemberExpression: 'object',
    CallExpression: 'callee',
    OptionalCallExpression: 'callee',
    TaggedTemplateExpression: 'tag',
    AssignmentExpression: 'left',
    BinaryExpression: 'left',
    LogicalExpression: 'left',
    ConditionalExpression: 'test',
};

const isLeftSide = ({parentPath, key}) => {
    const {node, type} = parentPath;
    const {extra = {}} = node;
    const {parenthesized} = extra;
    
    if (parenthesized)
        return false;
    
    return key === leftSide[type];
};

function isStatementStart(current) {
    while (isLeftSide(current))
        current = current.parentPath;
    
    return isInsideExpression(current);
}
