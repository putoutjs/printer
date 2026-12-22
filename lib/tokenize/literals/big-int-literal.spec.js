import {parse} from 'putout';
import {
    parse as babelParse,
    types,
} from '@putout/babel';
import {createTest} from '#test';
import {print} from '#printer';

const {test} = createTest(import.meta.url);

test('printer: tokenize: literals: BigIntLiteral: no raw', (t) => {
    const ast = parse('x = 1;');
    
    ast.program.body[0].expression.right = types.bigIntLiteral(5n);
    
    const result = print(ast);
    const expected = 'x = 5n;\n';
    
    t.equal(result, expected);
    t.end();
});

test('printer: tokenize: literals: BigIntLiteral: extra.raw', (t) => {
    const ast = babelParse('x = 0x1Fn ** 2n;');
    const result = print(ast);
    const expected = 'x = 0x1Fn ** 2n;\n';
    
    t.equal(result, expected);
    t.end();
});
