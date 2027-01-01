import {createTypeChecker} from '@putout/type-checker';

export const maybeTypeAnnotation = (visit) => (path, printer, semantics) => {
    visit(path, printer, semantics);
    
    maybePrintTypeAnnotation(path, printer);
};

const isMatch = createTypeChecker([
    '-: parentPath -> SequenceExpression',
    '+: parentPath -> !MemberExpression',
]);

export function maybePrintTypeAnnotation(path, printer) {
    const {node} = path;
    
    const {typeAnnotation} = node;
    const {write, traverse} = printer;
    
    if (!isMatch(path))
        return;
    
    if (typeAnnotation) {
        write(':');
        write.space();
        traverse(path.get('typeAnnotation'));
    }
}
