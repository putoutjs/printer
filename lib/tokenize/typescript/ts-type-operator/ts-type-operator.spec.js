import {createTest} from '#test';

const {test, fixture} = createTest(import.meta.url);

test('printer: tokenizer: typescript: TSTypeOperator: array', (t) => {
    t.print(fixture.tsTypeOperatorArray);
    t.end();
});

test('printer: tokenizer: typescript: TSTypeOperator: as expression', (t) => {
    t.print(fixture.tsTypeOperatorAsExpression);
    t.end();
});

test('printer: tokenizer: typescript: TSTypeOperator: indexed', (t) => {
    t.print(fixture.tsTypeOperatorIndexed);
    t.end();
});

test('printer: tokenizer: typescript: TSTypeOperator: index', (t) => {
    t.print(fixture.tsTypeOperatorIndex);
    t.end();
});

test('printer: tokenizer: typescript: TSTypeOperator: readonly', (t) => {
    t.print(fixture.tsTypeOperatorReadonly);
    t.end();
});

test('printer: tokenizer: typescript: TSTypeOperator: unique', (t) => {
    t.print(fixture.tsTypeOperatorUnique);
    t.end();
});

test('printer: tokenizer: typescript: TSTypeOperator: infer', (t) => {
    t.print(fixture.tsTypeOperatorInfer);
    t.end();
});

test('printer: tokenizer: typescript: TSTypeOperator: intersection', (t) => {
    t.print(fixture.tsTypeOperatorIntersection);
    t.end();
});

test('printer: tokenizer: typescript: TSTypeOperator: intersection indexed', (t) => {
    t.print(fixture.tsTypeOperatorIntersectionIndexed);
    t.end();
});

test('printer: tokenizer: typescript: TSTypeOperator: intersection operand', (t) => {
    t.print(fixture.tsTypeOperatorIntersectionOperand);
    t.end();
});

test('printer: tokenizer: typescript: TSTypeOperator: constructor', (t) => {
    t.print(fixture.tsTypeOperatorConstructor);
    t.end();
});

test('printer: tokenizer: typescript: TSTypeOperator: optional', (t) => {
    t.print(fixture.tsTypeOperatorOptional);
    t.end();
});
