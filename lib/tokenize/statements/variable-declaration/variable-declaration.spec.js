import {transform, parse} from 'putout';
import {lint} from 'samadhi';
import {montag} from 'montag';
import {createTest} from '#test';
import {print} from '#printer';

const {test, fixture} = createTest(import.meta.url);

test('putout: printer: variable-declaration: newline', (t) => {
    const source = 'var b = a ** 8;\n';
    const ast = parse(source);
    const result = print(ast);
    
    t.equal(result, source);
    t.end();
});

test('putout: printer: variable-declaration: export', (t) => {
    const source = 'export const x = () => 5;\n';
    const ast = parse(source);
    const result = print(ast);
    
    t.equal(result, source);
    t.end();
});

test('putout: printer: variable-declaration: react-hooks', (t) => {
    const source = fixture.reactHooks;
    const expected = fixture.reactHooksFix;
    const ast = parse(source);
    
    transform(ast, {
        plugins: ['react-hooks'],
    });
    
    const result = print(ast);
    
    t.equal(result, expected);
    t.end();
});

test('putout: printer: statement: variable-declaration: const: newline', (t) => {
    t.print(fixture.constNewline);
    t.end();
});

test('printer: tokenizer: statement: variable-declaration: inside-body: newline', (t) => {
    t.print(fixture.constInsideBodyNewline);
    t.end();
});

test('printer: tokenizer: statement: variable-declaration: const: one-one: call', (t) => {
    t.print(fixture.constOneOneCall);
    t.end();
});

test('printer: tokenizer: statement: variable-declaration: const-couple', (t) => {
    t.print(fixture.constCouple);
    t.end();
});

test('printer: tokenizer: statement: variable-declaration: const-couple: one line', (t) => {
    t.print(fixture.constCoupleOneLine);
    t.end();
});

test('printer: tokenizer: statement: variable-declaration: const-couple: maxVariablesInOneLine', (t) => {
    t.print(fixture.constMaxVariablesInOneLine);
    t.end();
});

test('printer: tokenizer: statement: variable-declaration: var', (t) => {
    t.print(fixture.var);
    t.end();
});

test('printer: tokenizer: statement: variable-declaration: const-new-lines', (t) => {
    t.print(fixture.constNewlines);
    t.end();
});

test('printer: tokenizer: statement: variable-declaration: var-label', (t) => {
    t.print(fixture.varLabel);
    t.end();
});

test('printer: tokenizer: statement: variable-declaration: before function', (t) => {
    t.print(fixture.variableDeclarationBeforeFunction);
    t.end();
});

test('printer: tokenizer: variable-declaration: no-declaration', (t) => {
    const source = montag`
                
                const a = 5;
    
    `;
    
    const ast = parse(source);
    
    ast.program.body[0].declarations = [];
    
    const result = print(ast, {
        format: {
            space: '',
            indent: '',
            newline: '',
            endOfFile: '',
        },
    });
    
    t.equal(result, 'const;');
    t.end();
});

test('printer: tokenizer: variable-declaration: space', (t) => {
    const ast = parse(fixture.varSpace);
    
    const result = print(ast, {
        format: {
            space: '',
            indent: '',
            newline: '',
            endOfFile: '',
        },
    });
    
    t.equal(result, fixture.varSpaceFix);
    t.end();
});

test('putout: printer: variable-declaration: no-loc-line', async (t) => {
    const source = fixture.varNoLocLine;
    const ast = parse(source);
    
    await lint(source, {
        fix: true,
    });
    const result = print(ast);
    
    t.equal(result, source);
    t.end();
});

test('printer: tokenizer: var: before if', async (t) => {
    const {compile} = await import('goldstein');
    const result = await compile(fixture.varBeforeIf);
    const expected = `${fixture.varBeforeIf}\n`;
    
    t.equal(result, expected);
    t.end();
});

test('printer: tokenizer: statement: variable-declaration: const: inside for-of', (t) => {
    t.print(fixture.constInsideForOf);
    t.end();
});

test('printer: tokenizer: statement: variable-declaration: const: inside for', (t) => {
    t.print(fixture.constInsideFor);
    t.end();
});

test('printer: tokenizer: statement: variable-declaration: const: two: before for-of', (t) => {
    t.print(fixture.constTwoBeforeForOf);
    t.end();
});

test('printer: tokenizer: statement: variable-declaration: let: before for', (t) => {
    const source = fixture.letBeforeForOf;
    const ast = parse(source);
    
    transform(ast, {
        rules: {
            'for-of': 'off',
            'for-of/add-missing-declaration': 'on',
        },
        plugins: ['for-of'],
    });
    const result = print(ast);
    
    t.equal(result, fixture.letBeforeForOfFix);
    t.end();
});

test('putout: printer: variable-declaration: declarator: comment: previous-line', (t) => {
    t.print(fixture.declaratorCommentPreviousLine);
    t.end();
});

test('putout: printer: variable-declaration: declarator: comment: couple', (t) => {
    t.print(fixture.declaratorCommentCouple);
    t.end();
});

test('putout: printer: variable-declaration: declarator: comment: block', (t) => {
    t.print(fixture.declaratorCommentBlock);
    t.end();
});

test('putout: printer: variable-declaration: const: next multiline', (t) => {
    t.print(fixture.constNextMultiline);
    t.end();
});

test('putout: printer: variable-declaration: const: remove newline before multiline', (t) => {
    const ast = parse(fixture.constNewlineBeforeMultiline);
    const result = print(ast);
    
    t.equal(result, fixture.constNewlineBeforeMultilineFix);
    t.end();
});

test('putout: printer: variable-declaration: const: keep newline when next uses current', (t) => {
    t.print(fixture.constNextUsesCurrent);
    t.end();
});

test('putout: printer: variable-declaration: const: next uses current: no newline', (t) => {
    t.print(fixture.constNextUsesCurrentNoNewline);
    t.end();
});
