import {createTest} from '#test';

const {test, fixture} = createTest(import.meta.url);

test('printer: tokenizer: statement: do-while', (t) => {
    t.print(fixture.doWhileStatement);
    t.end();
});

test('printer: tokenizer: statement: do-while: label', (t) => {
    t.print(fixture.doWhileLabel);
    t.end();
});

test('printer: tokenizer: statement: do-while: minify', (t) => {
    t.print(fixture.doWhileStatementMinify, {
        format: {
            space: '',
        },
    });
    t.end();
});

test('printer: tokenizer: statement: do-while: blank line after', (t) => {
    t.print(fixture.doWhileBlankLine);
    t.end();
});
