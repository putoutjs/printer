import {lint} from '@putout/eslint/lint';
import {createTest} from '#test';

const {fixture, test} = createTest(import.meta.url);

test('putout: printer: statement: try-statement', (t) => {
    t.print(fixture.tryStatement);
    t.end();
});

test('putout: printer: statement: try-statement: align with eslint-plugin-putout: keyword-spacing', async (t) => {
    const {safeRules} = await import('eslint-plugin-putout');
    const [code] = lint(fixture.tryStatement, {
        rules: {
            'putout/putout': ['error', {
                ignore: ['!**/fixture'],
                rules: safeRules,
            }],
        },
    });
    
    t.equal(code, fixture.tryStatement);
    t.end();
});

test('putout: printer: statement: try-statement: minify', (t) => {
    t.print(fixture.tryStatementMinify, {
        format: {
            space: '',
        },
    });
    t.end();
});

test('putout: printer: statement: try-statement: finally', (t) => {
    t.print(fixture.tryFinally);
    t.end();
});

test('printer: tokenizer: try-statement: inside block: next', (t) => {
    t.print(fixture.tryInsideBlockNext);
    t.end();
});

test('printer: tokenizer: try-statement: catch, finally', (t) => {
    t.print(fixture.tryCatchFinally);
    t.end();
});

test('printer: tokenizer: try-statement: finally: next if', (t) => {
    t.print(fixture.tryFinallyNextIf);
    t.end();
});

test('printer: tokenizer: try-statement: only finally: next if', (t) => {
    t.print(fixture.tryOnlyFinallyNextIf);
    t.end();
});
