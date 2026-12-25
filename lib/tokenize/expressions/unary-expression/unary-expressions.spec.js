import {createTest} from '#test';

const {test, fixture} = createTest(import.meta.url);

test('printer: tokenizer: unary-expression: await-expression', (t) => {
    t.print(fixture.awaitExpression);
    t.end();
});

test('printer: tokenizer: unary-expression: throw', (t) => {
    t.print(fixture.unaryThrow);
    t.end();
});

test('printer: tokenizer: unary-expression: update-expression-parens', (t) => {
    t.print(fixture.updateExpressionParens);
    t.end();
});

test('printer: tokenizer: unary-expression: await-expression: parens', (t) => {
    t.print(fixture.awaitExpressionParens);
    t.end();
});

test('printer: tokenizer: unary-expression: comment: throw', (t) => {
    t.print(fixture.throwCommentLine);
    t.end();
});

test('printer: tokenizer: unary-expression: comment: yield', (t) => {
    t.print(fixture.yieldCommentLine);
    t.end();
});

test('printer: tokenizer: unary-expression: comment: await', (t) => {
    t.print(fixture.awaitCommentLine);
    t.end();
});

test('printer: tokenizer: unary-expression: nested sign', (t) => {
    t.print(fixture.unaryNestedSign);
    t.end();
});

test('printer: tokenizer: unary-expression: throw: next', (t) => {
    t.print(fixture.throwNext);
    t.end();
});
