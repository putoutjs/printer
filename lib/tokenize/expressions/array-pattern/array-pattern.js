import {createTypeChecker} from '@putout/type-checker';
import {maybeTypeAnnotation} from '../../maybe/maybe-type-annotation.js';
import {
    hasCommentItem,
    isSameLineArg,
    isTrailingCommentArg,
} from '../call-expression/comments.js';

const isForOf = ({parentPath}) => parentPath.parentPath.parentPath?.isForOfStatement();

const hasCommentElements = (path) => hasCommentItem(path.get('elements'));

const hasManyElements = ({node}, {maxElementsInOneLine}) => node.elements.length > maxElementsInOneLine;

const isNewLineArray = createTypeChecker([
    ['+', hasCommentElements],
    ['-', isForOf],
    ['+', hasManyElements],
]);

const isInsideInlineArrayPattern = createTypeChecker([
    ['-: parentPath -> !ArrayPattern'],
    ['-: parentPath ->', isNewLineArray],
    ['+: parentPath -> ArrayPattern'],
]);

const isCommaAfter = createTypeChecker([
    ['-: -> RestElement'],
    ['+: -> !', isTrailingCommentArg],
]);

const isSoleObjectPattern = createTypeChecker([
    ['-: parentPath -> !ObjectProperty'],
    ['-: parentPath.parentPath.parentPath -> ArrayPattern'],
    ['-: node.elements.length', '!=', 1],
    ['+: node.elements.0 -> ObjectPattern'],
]);

export const ArrayPattern = maybeTypeAnnotation((path, {indent, maybe, print}, semantics) => {
    print('[');
    
    const elements = path.get('elements');
    const isNested = isInsideInlineArrayPattern(path, semantics) || isSoleObjectPattern(path);
    
    maybe.indent.inc(!isNested);
    
    const isNewLine = isNewLineArray(path, semantics);
    const n = elements.length - 1;
    
    maybe.print(isNewLine && elements.length, '\n');
    
    for (const [index, element] of elements.entries()) {
        maybe.indent(isNewLine);
        print(element);
        
        if (isNewLine) {
            const next = elements[index + 1];
            
            maybe.print(isCommaAfter(element), ',');
            
            if (next && isSameLineArg(next)) {
                print.space();
                print(`//${next.node.leadingComments[0].value}`);
            }
            
            print('\n');
        } else if (index < n) {
            print(',');
            print.space();
        }
    }
    
    indent.dec();
    maybe.indent(elements.length && isNewLine);
    maybe.indent.inc(isNested);
    print(']');
});
