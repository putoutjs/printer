import {createTypeChecker} from '@putout/type-checker';

const isPlus = (a) => a === '+';

const isRightOnLeftEndLine = ({node}) => {
    const {left, right} = node;
    return left.loc?.end.line === right.loc?.start.line;
};

export const isConcatenation = createTypeChecker([
    ['-: parentPath -> ReturnStatement'],
    ['-: node.operator -> !', isPlus],
    ['-: node.loc', isSameLine],
    ['-', isRightOnLeftEndLine],
    ['+: -> BinaryExpression'],
]);

function isSameLine(loc) {
    const startLine = loc?.start.line;
    const endLine = loc?.end.line;
    
    return startLine === endLine;
}
