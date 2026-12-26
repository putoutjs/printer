import {maybeParens} from '#maybe-parens';
import {isRequiredParens} from '#is-required-parens';

export const TSIntersectionType = maybeParens({
    checkParens: false,
    condition: isRequiredParens,
    print: (path, {traverse, write}) => {
        const types = path.get('types');
        const n = types.length - 1;
        
        for (const [i, type] of types.entries()) {
            const isLast = i === n;
            
            traverse(type);
            
            if (!isLast) {
                write.space();
                write('&');
                write.space();
            }
        }
    },
});
