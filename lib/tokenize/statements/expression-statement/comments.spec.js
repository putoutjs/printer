import {parse, transform} from 'putout';
import {print} from '@putout/printer';
import {types} from '@putout/babel';
import {createTest} from '#test';

const {isBlockStatement} = types;
const {test, fixture} = createTest(import.meta.url);

test('printer: tokenizer: statement: expression: leading comment', (t) => {
    t.print(fixture.expressionLeadingComment);
    t.end();
});

test('printer: tokenizer: statement: expression: comment: same line', (t) => {
    t.print(fixture.expressionCommentSameLine);
    t.end();
});

test('printer: tokenizer: statement: expression: comment: line: assign', (t) => {
    t.print(fixture.expressionCommentLineAssign);
    t.end();
});

test('printer: tokenizer: statement: expression: inside arrow: leading comment', (t) => {
    t.print(fixture.expressionInsideArrowLeadingComment);
    t.end();
});

test('printer: tokenizer: statement: expression: inside body: leading comment', (t) => {
    t.print(fixture.expressionInsideBodyLeadingComment);
    t.end();
});

test('printer: tokenizer: statement: expression: comment: same', (t) => {
    t.print(fixture.expressionCommentLineSame);
    t.end();
});

test('printer: tokenizer: statement: expression: blank line before leading comment block keeps its indent', (t) => {
    t.print(fixture.expressionBlankLineBeforeLeadingCommentBlock);
    t.end();
});

test('printer: tokenizer: statement: expression: trailing comment line: if: else', (t) => {
    t.print(fixture.expressionTrailingCommentLineIfElse);
    t.end();
});

test('printer: tokenizer: statement: expression: trailing comment line: if: last in block', (t) => {
    const ast = parse(fixture.expressionTrailingCommentLineIf);
    
    transform(ast, {
        plugins: [
            ['remove-useless-body', {
                report: () => `Avoid useless body`,
                include: () => [
                    'IfStatement',
                ],
                filter: (path) => {
                    return isBlockStatement(path.node.consequent);
                },
                fix: (path) => {
                    const {body} = path.node.consequent;
                    [path.node.consequent] = body;
                },
            }],
        ],
    });
    
    const result = print(ast);
    
    t.equal(result, fixture.expressionTrailingCommentLineIfFix);
    t.end();
});
