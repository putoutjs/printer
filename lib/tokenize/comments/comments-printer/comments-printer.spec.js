import {test, stub} from 'supertape';
import {
    hasLeadingCommentsPrinter,
    hasTrailingCommentsPrinter,
} from './comments-printer.js';

test('printer: comments-printer: trailing: line only', (t) => {
    const traverse = stub();
    
    traverse.printTrailingCommentLine = true;
    
    const result = hasTrailingCommentsPrinter(traverse);
    
    t.ok(result);
    t.end();
});

test('printer: comments-printer: leading: block only', (t) => {
    const traverse = stub();
    
    traverse.printLeadingCommentBlock = true;
    
    const result = hasLeadingCommentsPrinter(traverse);
    
    t.ok(result);
    t.end();
});
