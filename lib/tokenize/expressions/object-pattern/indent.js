import {createTypeChecker} from '#type-checker';
import {
    hasOptionIs,
    isInsideFn,
    isGenericLineIndent,
    isNextAssignObject,
    isPrevAssignObject,
} from './is.js';

export const isIndentBeforeProperty = createTypeChecker([
    ['-', isInsideFn],
    ['+', isPrevAssignObject],
    ['+', hasOptionIs],
]);

export const isIndentAfterNewline = createTypeChecker([
    ['-', isGenericLineIndent],
    ['-: node.value -> AssignmentPattern'],
    ['+', isNextAssignObject],
]);
