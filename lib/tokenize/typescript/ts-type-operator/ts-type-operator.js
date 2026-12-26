import {maybeParens} from '#maybe-parens';
import {isRequiredParens} from '#is-required-parens';

export const TSTypeOperator = maybeParens({
    checkParens: false,
    condition: isRequiredParens,
    print: (path, {write, print}) => {
        const {operator} = path.node;
        write(`${operator} `);
        print('__typeAnnotation');
    },
});
