import {createTypeChecker} from '@putout/type-checker';
import {
    isCoupleLines,
    isIdentifierAndIdentifier,
} from '#is';
import {isInsideOneElementArray} from './before-if.js';

export const afterIf = createTypeChecker([
    ['-: parentPath -> !ArrayExpression'],
    ['-: parentPath ->', isCoupleLines],
    ['+', isIdentifierAndIdentifier],
    ['+', isInsideOneElementArray],
]);
