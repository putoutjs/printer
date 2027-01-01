import {createTypeChecker} from '@putout/type-checker';
import {
    hasOptionIs,
    isGenericLineIndent,
    isNextAssignObject,
    isPrevAssignObject,
} from './is.js';

export const isIndentBeforeProperty = createTypeChecker([
    ['+', isPrevAssignObject],
    ['+', hasOptionIs],
]);

export const isIndentAfterNewline = createTypeChecker([
    ['-', isGenericLineIndent],
    ['-: node.value -> AssignmentPattern'],
    ['+', isNextAssignObject],
]);
