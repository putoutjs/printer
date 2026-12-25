import {hasTrailingComment} from '#is';
import {maybeDecorators} from '../maybe-get.js';

export const printParamDecorators = (path, {traverse, print}) => {
    for (const decorator of maybeDecorators(path)) {
        traverse(decorator);
        
        if (hasTrailingComment(decorator))
            print.breakline();
        else
            print(' ');
    }
};
