import {types} from '@putout/babel';
import {isLast} from '#is';

const {isLoop} = types;

export const EmptyStatement = (path, {write, maybe}) => {
    const {parentPath} = path;
    maybe.indent(isLoop(parentPath));
    write(';');
    maybe.write.newline(!isLast(path) && !isLast(parentPath));
};
