import {createTypeChecker} from '@putout/type-checker';

const isNumber = (a) => !Number.isNaN(a) && typeof a === 'number';

const PREV = {
    right: 'left',
    consequent: 'test',
    alternate: 'consequent',
};

const NEXT = {
    left: 'right',
    test: 'consequent',
    consequent: 'alternate',
};

const isLineComment = ({type}) => type === 'CommentLine';

const isInOrInstanceof = createTypeChecker([
    ['+: operator', '=', 'in'],
    ['+: operator', '=', 'instanceof'],
]);

const isBinaryLike = createTypeChecker([
    ['+: node.type', '=', 'LogicalExpression'],
    ['-: node.type', '!=', 'BinaryExpression'],
    ['+: node -> !', isInOrInstanceof],
]);

const isJSXAttributeSibling = ({key, parentPath}) => isNumber(key) && key > 0 && parentPath.isJSXOpeningElement();

const isGapParent = (path) => {
    const {key, parentPath} = path;
    
    if (key === 'right')
        return isBinaryLike(parentPath);
    
    if (key === 'consequent' || key === 'alternate')
        return parentPath.isConditionalExpression();
    
    return isJSXAttributeSibling(path);
};

const getPrev = ({key, parentPath}) => {
    if (typeof key === 'number')
        return parentPath.get('attributes')[key - 1];
    
    return parentPath.get(PREV[key]);
};

const getNextSibling = ({key, parentPath}) => {
    const siblings = parentPath.get('attributes');
    
    return siblings[key + 1];
};

const isSameLine = ({loc}, comment) => loc && comment.loc.start.line === loc.end.line;

const getGapComments = (path) => {
    if (!isGapParent(path))
        return [];
    
    const trailingComments = getPrev(path).node.trailingComments || [];
    const leadingComments = path.node.leadingComments || [];
    
    const comments = [...new Set([...trailingComments, ...leadingComments])];
    
    if (comments.every(isLineComment))
        return comments;
    
    return [];
};

export const isGapRight = (path) => getGapComments(path).length > 0;

export const isGapPrev = (path) => {
    const {key, parentPath} = path;
    
    if (typeof key === 'number') {
        const nextSibling = getNextSibling(path);
        
        return nextSibling && isGapRight(nextSibling);
    }
    
    const next = NEXT[key];
    
    return next && isGapRight(parentPath.get(next));
};

export const printGapSameLine = (path, {print}) => {
    const [comment] = getGapComments(path);
    
    if (!comment || !isSameLine(getPrev(path).node, comment))
        return;
    
    print.space();
    print(`//${comment.value}`);
};

export const printGapOwnLine = (path, {print}) => {
    const prev = getPrev(path).node;
    
    for (const [index, comment] of getGapComments(path).entries()) {
        if (!index && isSameLine(prev, comment))
            continue;
        
        print(`//${comment.value}`);
        print.breakline();
    }
};
