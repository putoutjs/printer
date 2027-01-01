import {createTypeChecker} from '@putout/type-checker';
import {
    isLast,
    noTrailingComment,
} from '#is';

const isInsideIfWithElse = createTypeChecker([
    '-: parentPath -> !IfStatement',
    '+: parentPath.node.alternate -> +',
]);

export const afterIf = createTypeChecker([
    ['+', isInsideIfWithElse],
    ['-', isLast],
    ['-: parentPath', isLast],
    ['+', noTrailingComment],
]);
