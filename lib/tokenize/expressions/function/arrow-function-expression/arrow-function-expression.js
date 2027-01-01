import {createTypeChecker} from '@putout/type-checker';
import {maybeParens} from '#maybe-parens';
import {printParams} from '#params';
import {printReturnType} from '#return-type';
import {isConcatenation} from '#is-concatenation';
import {isNewlineComment} from '../../binary-expression/comments.js';

const isBrokenConcatenation = createTypeChecker([
    ['-: -> !BinaryExpression'],
    ['+', isConcatenation],
]);

export const ArrowFunctionExpression = maybeParens((path, printer, semantics) => {
    const {print, maybe} = printer;
    
    const {async} = path.node;
    
    maybe.print(async, 'async ');
    printParams(path, printer, semantics);
    printReturnType(path, printer);
    
    print.space();
    print('=>');
    
    const body = path.get('body');
    
    const isJSX = body.isJSXElement();
    
    maybe.print.space(!isJSX && !isNewlineComment(body) && !isBrokenConcatenation(body));
    
    print('__body');
});
