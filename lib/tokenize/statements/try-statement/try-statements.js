import {types} from '@putout/babel';
import {
    isNext,
    isNextTry,
    isInsideBlock,
} from '#is';

const {isExpressionStatement} = types;

export const TryStatement = {
    print(path, {print, maybe}) {
        const finalizer = path.get('finalizer');
        print.indent();
        print('try');
        print.space();
        print('__block');
        print('__handler');
        
        if (finalizer.node) {
            print.space();
            print('finally');
            print.space();
            print(finalizer);
            maybe.print.newline(!isNext(path));
        }
    },
    afterSatisfy: () => [
        isNext,
    ],
    after(path, {print, maybe}) {
        const {handler, finalizer} = path.node;
        const needsBlankLine = isNextExpression(path) || isNextTry(path)
            || finalizer && isNextNotReturn(path);
        
        const isLineEnded = handler && !finalizer && isInsideBlock(path);
        
        maybe.print.newline(needsBlankLine && !isLineEnded);
        maybe.indent(needsBlankLine);
        print.newline();
    },
};

const isNextNotReturn = (path) => isNext(path) && !path.getNextSibling().isReturnStatement();

const isNextExpression = (path) => {
    return isExpressionStatement(path.getNextSibling());
};

export const CatchClause = (path, {print, maybe}) => {
    const {parentPath} = path;
    const param = path.get('param');
    const body = path.get('body');
    
    print.space();
    print('catch');
    
    if (!param.node) {
        print.space();
    } else {
        print('(');
        print(param);
        print(')');
        print.space();
    }
    
    print(body);
    maybe.print.newline(isInsideBlock(parentPath) && !parentPath.node.finalizer);
};
