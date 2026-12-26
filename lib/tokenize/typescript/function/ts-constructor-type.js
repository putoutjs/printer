import {maybeParens} from '#maybe-parens';
import {isRequiredParens} from '#is-required-parens';
import {printParams} from '#params';
import {printReturnType} from './print-return-type.js';

export const TSConstructorType = maybeParens({
    checkParens: false,
    condition: isRequiredParens,
    print: (path, printer, semantics) => {
        const {print} = printer;
        
        print('new');
        print(' ');
        
        printParams(path, printer, semantics);
        print.space();
        print('=>');
        print.space();
        printReturnType(path, printer);
    },
});
