import {parse, transform} from 'putout';
import {createTest} from '#test';
import {print} from '#printer';

const {test, fixture} = createTest(import.meta.url);

test('printer: tokenizer: statement: export: newline', (t) => {
    t.print(fixture.exportNewline);
    t.end();
});

test('printer: tokenizer: statement: export: before function', (t) => {
    const ast = parse(fixture.exportBeforeFunction);
    const result = print(ast);
    
    t.equal(result, fixture.exportBeforeFunctionFix);
    t.end();
});

test('printer: tokenizer: statement: export: before function: idempotent', (t) => {
    const ast = parse(fixture.exportBeforeFunctionFix);
    const result = print(ast);
    
    t.equal(result, fixture.exportBeforeFunctionFix);
    t.end();
});

test('printer: tokenizer: statement: export: before exported function', (t) => {
    const ast = parse(fixture.exportBeforeExportedFunction);
    const result = print(ast);
    
    t.equal(result, fixture.exportBeforeExportedFunctionFix);
    t.end();
});

test('printer: tokenizer: statement: export: before exported function: idempotent', (t) => {
    const ast = parse(fixture.exportBeforeExportedFunctionFix);
    const result = print(ast);
    
    t.equal(result, fixture.exportBeforeExportedFunctionFix);
    t.end();
});

test('printer: tokenizer: statement: export-default-declaration', (t) => {
    t.print(fixture.exportDefaultFunction);
    t.end();
});

test('printer: tokenizer: statement: export-from', (t) => {
    t.print(fixture.exportFrom);
    t.end();
});

test('printer: tokenizer: statement: export-from: couple', (t) => {
    t.print(fixture.exportFromCouple);
    t.end();
});

test('printer: tokenizer: statement: export: space', (t) => {
    const ast = parse(fixture.exportSpace);
    
    const result = print(ast, {
        format: {
            space: '',
            newline: '',
            indent: '',
            endOfFile: '',
        },
    });
    
    t.equal(result, fixture.exportSpaceFix);
    t.end();
});

test('printer: tokenizer: statement: export: empty', (t) => {
    t.print(fixture.exportEmpty);
    t.end();
});

test('printer: tokenizer: statement: export: default: declaration', (t) => {
    t.print(fixture.exportDefaultDeclaration);
    t.end();
});

test('printer: tokenizer: statement: export: inside block', (t) => {
    t.print(fixture.exportInsideBlock);
    t.end();
});

test('printer: tokenizer: statement: export: export default from', (t) => {
    t.print(fixture.exportDefaultFrom);
    t.end();
});

test('printer: tokenizer: statement: export: attributes', (t) => {
    t.print(fixture.exportAttributes);
    t.end();
});

test('printer: tokenizer: statement: export: after const', (t) => {
    const ast = parse(fixture.exportAfterConst);
    
    transform(ast, {
        rules: {
            'esm': 'off',
            'esm/remove-useless-export-specifiers': 'on',
        },
        plugins: ['esm'],
    });
    
    const result = print(ast);
    
    t.equal(result, fixture.exportAfterConstFix);
    t.end();
});

test('printer: tokenizer: statement: export: no trailing comma', (t) => {
    t.print(fixture.exportNoTrailingComma, {
        semantics: {
            trailingComma: false,
        },
    });
    t.end();
});

test('printer: tokenizer: statement: export: defer', (t) => {
    t.print(fixture.exportDefer);
    t.end();
});

test('printer: tokenizer: export-all: blank line after', (t) => {
    t.print(fixture.exportAllBlankLine);
    t.end();
});

test('printer: tokenizer: export declaration: decorated class after export', (t) => {
    t.print(fixture.exportDecoratedClassAfterExport);
    t.end();
});
