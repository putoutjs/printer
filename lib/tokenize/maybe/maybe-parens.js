import {isKeywordArgumentWithLine} from '../comments/comments-printer/argument-comments.js';
import {isRequiredParens} from './is-required-parens.js';

const isFn = (a) => typeof a === 'function';

export const isParens = (path) => {
    if (isKeywordArgumentWithLine(path))
        return false;
    
    const {extra = {}} = path.node;
    
    return extra.parenthesized || isRequiredParens(path);
};

export const maybeParens = (print) => {
    if (isFn(print))
        return maybeParensPrint(print);
    
    return maybeParensCondition(print);
};

const maybeParensPrint = (print) => ({
    condition: isParens,
    before(path, {write}) {
        write('(');
    },
    print,
    after(path, {write}) {
        write(')');
    },
});

const maybeParensCondition = ({print, condition, checkParens = true, ...rest}) => ({
    ...maybeParensPrint(print),
    ...rest,
    condition: (path, print, semantics) => {
        const is = condition?.(path, print, semantics);
        
        if (!checkParens)
            return is;
        
        return is || isParens(path);
    },
});
