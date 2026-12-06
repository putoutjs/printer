import {types} from '@putout/babel';
import {isNext, isInsideBlock} from '#is';

const {isBlockStatement} = types;

export const printTrailingCommentBlock = (path, printer, semantics, {printComment}) => {
    const {maybe, indent} = printer;
    const hasNext = isNext(path);
    
    maybe.print.breakline(!hasNext);
    indent();
    printComment();
};

export const printTrailingCommentLine = (path, printer, semantics, {printComment}) => {
    const hasNext = isNext(path);
    const {consequent} = path.node;
    const consequentIsBlock = isBlockStatement(consequent);
    const {print} = printer;
    
    print.indent();
    
    if (!hasNext && !consequentIsBlock)
        print.space();
    
    printComment();
    
    if (hasNext || isInsideBlock(path))
        print.newline();
};
