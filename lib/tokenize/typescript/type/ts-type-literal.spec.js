import {createTest} from '#test';

const {test, fixture} = createTest(import.meta.url);

test('printer: tokenizer: typescript: ts-type-literal', (t) => {
    t.print(fixture.tsTypeLiteral);
    t.end();
});

test('printer: tokenizer: typescript: ts-type-literal-one', (t) => {
    t.print(fixture.tsTypeLiteralOne);
    t.end();
});

test('printer: tokenizer: typescript: ts-type-literal: property', (t) => {
    t.print(fixture.tsTypeLiteralProperty);
    t.end();
});

test('printer: tokenizer: typescript: ts-type-literal: type argument inside of class', (t) => {
    t.print(fixture.tsTypeLiteralClass);
    t.end();
});

test('printer: tokenizer: typescript: ts-type-literal: index signature', (t) => {
    t.print(fixture.tsTypeLiteralIndexSignature);
    t.end();
});
