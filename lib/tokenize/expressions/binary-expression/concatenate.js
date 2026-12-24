import {maybeInsideBinary} from './maybe-inside-binary.js';
import {printBinaryGap} from './operand-comments.js';

export const concatenate = maybeInsideBinary((path, printer, {isIndentAfterLeft}) => {
    const {print, maybe} = printer;
    print('__left');
    maybe.indent.inc(isIndentAfterLeft);
    print.space();
    print('+');
    printBinaryGap(path, printer);
    print('__right');
});
