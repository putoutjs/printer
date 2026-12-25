import {isNewlineComment} from '../binary-expression/comments.js';

export const printSeparator = (path, {maybe}) => {
    maybe.print.space(!isNewlineComment(path.get('right')));
};
