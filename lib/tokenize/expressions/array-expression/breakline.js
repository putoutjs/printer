import {types} from '@putout/babel';
import {createTypeChecker} from '@putout/type-checker';
import {isSimpleAndNotEmptyObject} from '#is';

const {
    isSpreadElement,
    isCallExpression,
} = types;

const callWithLastElement = (fn) => (a) => fn(a.at(-1));

const isObjectWithTrailingLineComment = (node) => node?.type === 'ObjectExpression' && node.trailingComments?.some(isLineComment);

const isLineComment = ({type}) => type === 'CommentLine';

export const isBreaklineBeforeClosingSquareBrace = createTypeChecker([
    ['+: node.elements', callWithLastElement(isObjectWithTrailingLineComment)],
    ['-: -> !', isSimpleAndNotEmptyObject],
    ['-: node.elements', callWithLastElement(isSpreadElement)],
    ['+: node.elements -> !', callWithLastElement(isCallExpression)],
]);
