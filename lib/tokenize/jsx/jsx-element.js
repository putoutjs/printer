import {types} from '@putout/babel';
import {createTypeChecker} from '@putout/type-checker';
import {isNeedIndent} from './indent.js';

const isDeeplyNestedJSX = ({parentPath}) => {
    return isJSXElement(parentPath.parentPath?.parentPath?.parentPath);
};

const condition = createTypeChecker([
    '+: node.extra.parenthesized -> +',
    '+: parentPath -> ReturnStatement',
    '+: parentPath -> ParenthesizedExpression',
    '+: parentPath -> ArrowFunctionExpression',
    '+: parentPath -> VariableDeclarator',
]);

const {
    isJSXElement,
    isArrowFunctionExpression,
} = types;

const isInsideArrow = ({parentPath}) => isArrowFunctionExpression(parentPath);

const isInsideCallWithOneArg = createTypeChecker([
    ['-: parentPath -> !CallExpression'],
    ['+: parentPath.node.arguments.length', '=', 1],
]);

export const JSXElement = {
    condition,
    before(path, {write, indent, maybe}) {
        const {leadingComments} = path.node;
        const leadingCommentsCount = leadingComments?.length;
        
        maybe.write.space(!leadingCommentsCount && isInsideArrow(path));
        indent.inc();
        
        if (!leadingCommentsCount) {
            write('(');
            write.newline();
        }
    },
    print(path, {print, traverse, maybe}) {
        const needIndent = isNeedIndent(path);
        const parentCall = isInsideCallWithOneArg(path);
        
        maybe.indent.inc(needIndent);
        maybe.print.breakline(parentCall);
        
        print('__openingElement');
        path.get('children').map(traverse);
        print('__closingElement');
        
        maybe.indent.dec(needIndent);
        maybe.print.breakline(parentCall);
    },
    after(path, {write, indent, maybe}) {
        const {leadingComments} = path.node;
        const isJSX = isDeeplyNestedJSX(path);
        
        if (isJSX) {
            write.breakline();
            indent.dec();
        } else {
            indent.dec();
            write.breakline();
        }
        
        maybe.write(!leadingComments?.length, ')');
    },
};
