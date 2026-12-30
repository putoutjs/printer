import {createRequire} from 'node:module';
import {parse, transform} from 'putout';
import {createTest} from '#test';
import {print} from '#printer';

const require = createRequire(import.meta.url);
const {test, fixture} = createTest(import.meta.url);

test('printer: tokenizer: statement: block', (t) => {
    t.print(fixture.blockStatement);
    t.end();
});

test('printer: tokenizer: statement: block: newline', (t) => {
    t.print(fixture.blockNewline);
    t.end();
});

test('printer: tokenizer: statement: block: comments', (t) => {
    t.print(fixture.blockStatementComments);
    t.end();
});

test('printer: tokenizer: statement: block: if: nested', (t) => {
    t.print(fixture.blockIfNested);
    t.end();
});

test('printer: tokenizer: statement: block: inside chain', (t) => {
    t.print(fixture.blockInsideChain);
    t.end();
});

test('printer: tokenizer: statement: block: inside chain: export default', (t) => {
    t.print(fixture.blockInsideChainExportDefault);
    t.end();
});

test('printer: tokenizer: statement: block: inside chain: variable declarator', (t) => {
    t.print(fixture.blockInsideChainVariableDeclarator);
    t.end();
});

test('printer: tokenizer: statement: block: inside chain: export default: nested non-chained call keeps its own indent', (t) => {
    t.print(fixture.blockInsideChainExportDefaultNestedCall);
    t.end();
});

test('printer: tokenizer: statement: block: inside chain: assignment expression', (t) => {
    t.print(fixture.blockInsideChainAssignmentExpression);
    t.end();
});

test('printer: tokenizer: statement: block: inside chain: call not in chain-worthy position', (t) => {
    t.print(fixture.blockInsideChainNotTopCall);
    t.end();
});

test('printer: tokenizer: statement: block: directives', (t) => {
    const source = fixture.blockDirectives;
    const ast = parse(source, {
        printer: 'putout',
    });
    
    const {rules} = require('@putout/plugin-promises');
    
    transform(ast, {
        plugins: [
            ['convert-new-promise-to-async', rules['convert-new-promise-to-async']],
        ],
    });
    
    const code = print(ast);
    
    t.equal(code, fixture.blockDirectivesFix);
    t.end();
});

test('printer: tokenizer: block-statement: no comments', (t) => {
    const ast = parse(fixture.blockStatementNoComments);
    
    const result = print(ast, {
        format: {
            space: '',
            indent: '',
            newline: '',
            endOfFile: '',
        },
        semantics: {
            comments: false,
        },
    });
    
    t.equal(result, fixture.blockStatementNoCommentsFix);
    t.end();
});

test('printer: tokenizer: block-statement: inside chain: await', (t) => {
    t.print(fixture.blockInsideChainAwait);
    t.end();
});

test('printer: block-statement: chain in arrow argument', (t) => {
    t.print(fixture.chainInArrowArgument);
    t.end();
});
