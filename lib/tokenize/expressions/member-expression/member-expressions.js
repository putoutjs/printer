import {createTypeChecker} from '@putout/type-checker';
import {maybeParens} from '#maybe-parens';
import {maybePrintComputed} from '../object-expression/maybe-print-computed.js';
import {isLooksLikeChain} from './is-looks-like-chain/index.js';

const isObjectInsideArrow = createTypeChecker([
    '-: node.object -> !ObjectExpression',
    '+: parentPath -> ArrowFunctionExpression',
]);

const isComputed = ({node}) => node.computed;
const isIntegerObject = ({node}) => /^\d+$/.test(node.object.raw);

const isIntegerLiteral = createTypeChecker([
    ['-', isComputed],
    ['-: node.object -> !NumericLiteral'],
    ['+', isIntegerObject],
]);

export const isRootPathGet = ({node, parentPath}) => {
    const {object, property} = node;
    
    if (!object || object.type !== 'Identifier')
        return false;
    
    if (property.name !== 'get')
        return false;
    
    if (!parentPath.isCallExpression())
        return false;
    
    if (parentPath.node.callee !== node)
        return false;
    
    return parentPath.node.arguments.length === 1;
};

export const MemberExpression = maybeParens({
    condition: isObjectInsideArrow,
    print: (path, printer) => {
        const {
            print,
            maybe,
            traverse,
        } = printer;
        
        const object = path.get('object');
        const property = path.get('property');
        
        const {computed} = path.node;
        const isChain = isLooksLikeChain(path);
        const keepsAttachedToRoot = isChain && isRootPathGet(path);
        const doBreak = isChain && !keepsAttachedToRoot;
        
        const needsParens = isIntegerLiteral(path);
        
        maybe.print(needsParens, '(');
        traverse(object);
        maybe.print(needsParens, ')');
        
        if (computed)
            return maybePrintComputed(path, property, printer);
        
        maybe.indent.inc(doBreak);
        maybe.print.breakline(doBreak);
        
        print('.');
        print('__property');
        maybe.indent.dec(doBreak);
    },
});

export const OptionalMemberExpression = maybeParens((path, {print, maybe}) => {
    const {computed, optional} = path.node;
    
    print('__object');
    
    maybe.print(optional, '?.');
    maybe.print(!optional && !computed, '.');
    
    if (computed) {
        print('[');
        print('__property');
        print(']');
        
        return;
    }
    
    print('__property');
});
