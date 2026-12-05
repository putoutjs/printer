import {
    isGapRight,
    printGapSameLine,
    printGapOwnLine,
} from '../../comments/comments-printer/operand-comments.js';

export const hasBinaryComments = (path) => isGapRight(path.get('right'));

export const printBinaryGap = (path, printer) => {
    const right = path.get('right');
    
    printGapSameLine(right, printer);
    printer.print.breakline();
    printGapOwnLine(right, printer);
};

const isBeforeOperator = (operator) => operator === '||' || operator === '&&';

export const printBinaryWithComments = (path, printer) => {
    const {print, indent} = printer;
    const {operator} = path.node;
    
    if (isBeforeOperator(operator)) {
        print('__left');
        indent.inc();
        printBinaryGap(path, printer);
        print(operator);
        print.space();
        print('__right');
        indent.dec();
        
        return;
    }
    
    print('__left');
    print.space();
    print(operator);
    indent.inc();
    printBinaryGap(path, printer);
    print('__right');
    indent.dec();
};
