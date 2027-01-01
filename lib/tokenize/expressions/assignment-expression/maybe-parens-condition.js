import {createTypeChecker} from '@putout/type-checker';
import {hasLeadingComment} from '#is';
import {isParens} from '#maybe-parens';

const isKey = (name) => ({key}) => key === name;

const isCallee = createTypeChecker([
    ['-: -> !', isKey('callee')],
    ['+: parentPath -> CallExpression'],
    ['+: parentPath -> OptionalCallExpression'],
    ['+: parentPath -> NewExpression'],
]);

const isTag = createTypeChecker([
    ['-: -> !', isKey('tag')],
    ['+: parentPath -> TaggedTemplateExpression'],
]);

const isTest = createTypeChecker([
    ['-: -> !', isKey('test')],
    ['+: parentPath -> ConditionalExpression'],
]);

const isAwaited = createTypeChecker([
    ['-: -> !', isKey('argument')],
    ['+: parentPath -> AwaitExpression'],
]);

const isSuperClass = createTypeChecker([
    ['-: -> !', isKey('superClass')],
    ['+: parentPath -> ClassDeclaration'],
    ['+: parentPath -> ClassExpression'],
]);

const isRequiredParens = createTypeChecker([
    ['+', isCallee],
    ['+', isTag],
    ['+', isTest],
    ['+', isAwaited],
    ['+', isSuperClass],
]);

export const condition = (path, printer, semantics) => {
    const {parentPath} = path;
    const {type} = parentPath;
    const {roundBraces} = semantics;
    
    if (path.node.left.type === 'ObjectPattern')
        return true;
    
    if (parentPath.type === 'MemberExpression')
        return true;
    
    if (type === 'LogicalExpression')
        return true;
    
    if (type === 'BinaryExpression')
        return true;
    
    if (type === 'UnaryExpression')
        return true;
    
    if (isRequiredParens(path))
        return true;
    
    if (!roundBraces.assign && !hasLeadingComment(path))
        return false;
    
    return isParens(path);
};
