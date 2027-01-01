import {createTypeChecker} from '@putout/type-checker';
import {
    callWithNext,
    hasLeadingComment,
} from '#is';
import {isMultilineOption} from '../array-expression/is.js';

export const isNewlineAfterProperty = createTypeChecker([
    ['-: -> !', isMultilineOption],
    ['+: -> !', callWithNext(hasLeadingComment)],
]);
