import {maybeParens} from '#maybe-parens';
import {printParamDecorators} from '../maybe/print-param-decorators.js';
import {maybeTypeAnnotation} from '../maybe/maybe-type-annotation.js';

export const Identifier = maybeParens(maybeTypeAnnotation((path, printer) => {
    const {write, maybe} = printer;
    
    const {node} = path;
    const {name, optional} = node;
    
    printParamDecorators(path, printer);
    
    write(name);
    maybe.write(optional, '?');
}));
