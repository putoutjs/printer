import {createTypeChecker} from '@putout/type-checker';
import {markAfter} from '#mark';
import {isInsideBlock} from '#is';
import {parseComments} from '#comments';
import {getDirectives} from './get-directives.js';
import {isCallInsideChain} from './is-call-inside-chain.js';
import {shouldAddNewlineAfter} from './block-statement-newline.js';
import {isMultiLine} from '../../expressions/array-expression/newline.js';

const isArrayTupleOfThree = createTypeChecker([
    ['-: -> !ArrayExpression'],
    ['+: node.elements.length', '=', 3],
]);

const isInsideArrayTupleOfThree = createTypeChecker([
    ['-: parentPath.parentPath -> !', isArrayTupleOfThree],
    ['+: parentPath.parentPath -> !', isMultiLine],
]);

const hasDirectives = (a) => getDirectives(a).length;

const isNewlineAfterOpenCurlyBrace = createTypeChecker([
    ['+', hasDirectives],
    ['+: node.body.length -> +'],
]);

const isLinebreakAfterDirectives = createTypeChecker([
    ['-: node.body.length -> -'],
    ['+', hasDirectives],
]);

export const BlockStatement = {
    beforeIf: isInsideBlock,
    before: (path, {indent}) => {
        indent();
    },
    print(path, printer, semantics) {
        const {
            indent,
            maybe,
            write,
            traverse,
        } = printer;
        
        const body = path.get('body');
        const directives = getDirectives(path);
        const insideArray = isInsideArrayTupleOfThree(path, semantics);
        
        maybe.indent.inc(!insideArray);
        write('{');
        
        if (isNewlineAfterOpenCurlyBrace(path))
            write.newline();
        
        for (const directive of directives) {
            traverse(directive);
        }
        
        if (isLinebreakAfterDirectives(path))
            write.linebreak();
        
        const callInsideChain = isCallInsideChain(path);
        
        maybe.indent.inc(callInsideChain);
        
        for (const element of body) {
            traverse(element);
        }
        
        parseComments(path, printer, semantics);
        
        indent.dec();
        
        maybe.indent(body.length);
        maybe.indent.inc(insideArray);
        write('}');
        
        maybe.indent.dec(callInsideChain);
    },
    afterIf: shouldAddNewlineAfter,
    after(path, {write}) {
        write.newline();
        markAfter(path.parentPath);
    },
};
