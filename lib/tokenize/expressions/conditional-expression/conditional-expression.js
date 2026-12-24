import {maybeParens} from '#maybe-parens';
import {isExponentiationOperand} from '../binary-expression/maybe-parens-condition.js';
import {
    isConditionalExpressionMultiline,
    printConditionalExpressionMultiline,
} from './conditional-expression-multiline.js';

const conditionalExpression = (path, printer) => {
    const {print} = printer;
    
    if (isConditionalExpressionMultiline(path)) {
        printConditionalExpressionMultiline(path, printer);
        return;
    }
    
    print('__test');
    print.space();
    print('?');
    print.space();
    print('__consequent');
    print.space();
    print(':');
    print.space();
    print('__alternate');
};

export const ConditionalExpression = maybeParens({
    condition: isExponentiationOperand,
    print: conditionalExpression,
});
