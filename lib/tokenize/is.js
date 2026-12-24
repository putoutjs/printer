import {types} from '@putout/babel';
import {createTypeChecker} from '#type-checker';

const {
    isStringLiteral,
    isIdentifier,
    isIfStatement,
    isStatement,
    isForOfStatement,
    isVariableDeclaration,
    isMemberExpression,
    isArrayExpression,
    isObjectExpression,
    isLabeledStatement,
    isTryStatement,
    isProgram,
    isBlockStatement,
    isTSModuleBlock,
    isSwitchCase,
    isExpressionStatement,
    isExportDeclaration,
    isVariableDeclarator,
    isArrowFunctionExpression,
} = types;

export const isInsideProgram = (path) => isProgram(path.parentPath);
export const isInsideBlock = (path) => isBlockStatement(path.parentPath);
export const isInsideSwitchCase = (path) => isSwitchCase(path.parentPath);
export const isInsideBody = ({node, parentPath}) => node === parentPath.node.body;
export const isInsideExpression = ({parentPath}) => isExpressionStatement(parentPath);
export const isInsideArray = (path) => isArrayExpression(path.parentPath);

export const isInsideTSModuleBlock = ({parentPath}) => isTSModuleBlock(parentPath);

export const isInsideExportDeclaration = ({parentPath}) => isExportDeclaration(parentPath);
export const isInsideCall = ({parentPath}) => parentPath.isCallExpression();
export const isInsideReturn = ({parentPath}) => parentPath.isReturnStatement();
export const callWithNext = (fn) => (path) => fn(path.getNextSibling());
export const callWithPrev = (fn) => (path) => fn(path.getPrevSibling());
export const callWithParent = (fn) => (path) => fn(path.parentPath);

export const isNext = callWithNext((next) => {
    if (!next.node)
        return false;
    
    return !next.isEmptyStatement();
});

export const hasBody = ({node}) => node.body.body.length;

export const hasEmptyBody = (path) => !path.node.body.length;

export const isNextTry = (path) => {
    return isTryStatement(path.getNextSibling());
};

export const isPrev = (path) => {
    const next = path.getPrevSibling();
    return next.node;
};

export const isNextParent = (path) => isNext(path.parentPath);
export const isLast = (path) => isInsideProgram(path) && !isNext(path);

export const isFirst = (path) => path.node === path.parentPath.node.body?.[0];
export const isParentLast = (path) => isLast(path.parentPath);

export function isCoupleLines(path) {
    const start = path.node?.loc?.start?.line;
    const end = path.node?.loc?.end?.line;
    
    return end !== start;
}

const isCompactCallArg = (path) => path.parentPath.isCallExpression() && path.isArrayExpression() && isStringAndArray(path);

export const isOnNextLineOfParent = ({node, parentPath}) => !isCompactCallArg(parentPath) && node.loc?.start.line > parentPath.node.loc?.start.line;

export const exists = (a) => a.node;

export function isStringAndIdentifier(path) {
    const {elements} = path.node;
    const [a, b] = elements;
    
    return isStringLiteral(a) && isIdentifier(b);
}

const checkObject = (elements) => {
    let a = elements.at(-1);
    
    if (!isObjectExpression(a))
        a = elements.at(-2);
    
    if (!isObjectExpression(a))
        return false;
    
    return a.node.properties.length;
};

export const isSimpleAndNotEmptyObject = (path) => {
    const elements = path.get('elements');
    const [a] = elements;
    
    const simpleTypes = [
        'Identifier',
        'SpreadElement',
        'ArrayExpression',
        'CallExpression',
        'NewExpression',
    ];
    
    if (a && !simpleTypes.includes(a.type))
        return false;
    
    return checkObject(elements);
};

export const isIdentifierAndIdentifier = (path) => {
    const {elements} = path.node;
    
    if (elements.length !== 2)
        return;
    
    const [a, b] = elements;
    
    return isIdentifier(a) && isIdentifier(b);
};

export const isStringAndMember = (path) => {
    const {elements} = path.node;
    const [a, b] = elements;
    
    return isStringLiteral(a) && isMemberExpression(b);
};
export const isIdentifierAndString = (path) => {
    const {elements} = path.node;
    const [a, b] = elements;
    
    return isIdentifier(a) && isStringLiteral(b);
};
export const isStringAndArray = (path) => {
    const elements = path.get('elements');
    
    if (elements.length !== 2)
        return false;
    
    const [a, b] = elements;
    
    if (!isStringLiteral(a))
        return false;
    
    if (!isArrayExpression(b))
        return false;
    
    return !isStringAndIdentifier(b);
};

const isIfOrStatement = (a) => isIfStatement(a) || isStatement(a);
const isForOfOrStatement = (a) => isForOfStatement(a) || isStatement(a);

export const isIf = (path) => isIfStatement(path.find(isIfOrStatement));

export const isForOf = (path) => {
    const current = path.find(isForOfOrStatement);
    
    if (isForOfStatement(current))
        return true;
    
    if (isVariableDeclaration(current))
        return isForOfStatement(current.parentPath);
    
    return false;
};

export const isInsideIf = (path) => path.parentPath?.isIfStatement();

export const isNewlineBetweenSiblings = (path) => {
    const endCurrent = path.node?.loc?.end?.line;
    const startNext = path.getNextSibling().node?.loc?.start?.line;
    
    if (!startNext)
        return false;
    
    return startNext - endCurrent > 1;
};

export const isBlankLineAfter = (path) => {
    const next = path.getNextSibling().node;
    const start = (next?.leadingComments?.[0] || next)?.loc?.start.line;
    
    return start - path.node.loc?.end.line > 1;
};

export const isInsideLabel = ({parentPath}) => isLabeledStatement(parentPath);

export const satisfy = (conditions) => (path) => {
    for (const condition of conditions)
        if (condition(path))
            return true;
    
    return false;
};

const parseNode = (path) => path.node || path;

export const hasCoupleTrailingComments = (path) => {
    const node = parseNode(path);
    return node?.trailingComments?.length > 1;
};

export const hasTrailingComment = (path) => {
    const node = parseNode(path);
    return node.trailingComments?.length;
};

export const hasDecorators = (path) => {
    const {decorators} = path.node;
    
    if (!decorators)
        return false;
    
    return decorators.length;
};
export const hasLeadingComment = (path) => path.node?.leadingComments?.length;

export const noTrailingComment = (path) => !path.node.trailingComments?.length;

const isPathFirstArg = ({node, parentPath}) => {
    const [first] = parentPath.node.arguments;
    return node === first;
};

function isPathLastArg({node, parentPath}) {
    const last = parentPath.node.arguments.at(-1);
    return node === last;
}

export const isFirstArgOfCall = createTypeChecker([
    ['-: parentPath -> !CallExpression'],
    ['+', isPathFirstArg],
]);

export const isLastArgInCall = createTypeChecker([
    ['-: parentPath -> !CallExpression'],
    ['+', isPathLastArg],
]);

const hasBodyStatements = (path) => path.node.body.body.length;

export const isLastEmptyInBlock = createTypeChecker([
    ['-: node.body -> !BlockStatement'],
    ['-', isNext],
    ['-', hasBodyStatements],
    ['+: parentPath -> BlockStatement'],
    ['-: parentPath -> !LabeledStatement'],
    ['+: parentPath.parentPath -> BlockStatement'],
]);

export const isInsideVar = (path) => {
    const {parentPath} = path;
    
    if (isVariableDeclarator(parentPath) && path === parentPath.get('init'))
        return true;
    
    if (!isArrowFunctionExpression(parentPath))
        return false;
    
    return isVariableDeclarator(parentPath.parentPath);
};

export const isClassMember = ({parentPath}) => parentPath.isClassBody();
