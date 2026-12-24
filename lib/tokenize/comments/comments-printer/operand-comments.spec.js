import {parse} from 'putout';
import {test} from 'supertape';
import {print} from '#printer';

test('printer: comments-printer: operand: in', (t) => {
    const source = 'const a = b in // c\n    d;\n';
    const result = print(parse(source));
    
    t.match(result, '// c');
    t.end();
});

test('printer: comments-printer: operand: instanceof', (t) => {
    const source = 'const a = b instanceof // c\n    D;\n';
    const result = print(parse(source));
    
    t.match(result, '// c');
    t.end();
});
