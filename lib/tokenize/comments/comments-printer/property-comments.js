import {createTypeChecker} from '@putout/type-checker';
import {markBefore} from '#mark';

export const isFirstProperty = (path) => path === path.parentPath.get('properties')[0];

export const printPropertyLeadingCommentLine = (path, printer, semantics, {printComment, isLast, isPreviousLine}) => {
    const {print, maybe} = printer;
    const first = isFirstProperty(path);
    
    maybe.indent(first);
    
    if (isPreviousLine())
        maybe.print.breakline(!first);
    else
        print.space();
    
    printComment();
    
    if (isLast) {
        print.breakline();
        return;
    }
    
    print.newline();
};

const isFirstComment = (path, {index}) => !index;

const isOneLineBlock = (path, {index}) => {
    const {loc, value} = path.node.leadingComments[index];
    
    return !value.includes('\n') && loc.start.line === loc.end.line;
};

const isOnPrevLine = (path) => {
    const [comment] = path.node.leadingComments;
    const prev = path.getPrevSibling();
    
    if (!prev.node.loc)
        return false;
    
    return comment.loc.start.line === prev.node.loc.end.line;
};

const isSameLineBlock = createTypeChecker([
    ['-: -> !', isFirstComment],
    ['-', isFirstProperty],
    ['-: -> !', isOneLineBlock],
    ['+', isOnPrevLine],
]);

export const printPropertyLeadingCommentBlock = (path, printer, semantics, {printComment, index}) => {
    const {
        maybe,
        indent,
        print,
    } = printer;
    
    if (isSameLineBlock(path, {index})) {
        const {value} = path.node.leadingComments[index];
        
        print.space();
        print(`/*${value}*/`);
        print.breakline();
        markBefore(path);
        
        return;
    }
    
    const first = isFirstProperty(path);
    
    maybe.indent(first);
    maybe.print.breakline(!first && !index);
    printComment();
    markBefore(path);
    indent();
};
