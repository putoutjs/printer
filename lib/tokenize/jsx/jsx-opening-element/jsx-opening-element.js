import {isCoupleLines} from '#is';
import {isIndent, isIndentBefore} from './indent.js';
import {
    isGapRight,
    printGapSameLine,
    printGapOwnLine,
} from '../../comments/comments-printer/operand-comments.js';

export const JSXOpeningElement = (path, printer) => {
    const {print, maybe} = printer;
    const coupleLines = isCoupleLines(path);
    const shouldIndent = isIndent(path);
    
    maybe.indent.inc(shouldIndent);
    maybe.indent(isIndentBefore(path));
    print('<');
    print('__name');
    
    const attributes = path.get('attributes');
    
    for (const [i, attr] of attributes.entries()) {
        maybe.print.space(!coupleLines);
        print(attr);
        
        const next = attributes[i + 1];
        
        if (next && isGapRight(next)) {
            printGapSameLine(next, printer);
            printGapOwnLine(next, printer);
        }
    }
    
    if (isCoupleLines(path))
        print.breakline();
    
    if (path.node.selfClosing)
        print('/');
    
    print('>');
    maybe.indent.dec(shouldIndent);
};
