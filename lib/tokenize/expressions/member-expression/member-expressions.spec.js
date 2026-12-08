import {parse, transform} from 'putout';
import {traverse} from '@putout/babel';
import {createTest} from '#test';
import {print} from '#printer';
import {isRootPathGet} from './member-expressions.js';

const {test, fixture} = createTest(import.meta.url);

const findGetMemberExpression = (ast) => {
    let found;
    
    traverse(ast, {
        MemberExpression(path) {
            if (path.node.property.name === 'get')
                found = path;
        },
    });
    
    return found;
};

test('printer: tokenizer: member-expression', (t) => {
    t.print(fixture.memberExpression);
    t.end();
});

test('printer: tokenizer: member-expression: comment', (t) => {
    t.print(fixture.memberExpressionComment);
    t.end();
});

test('printer: tokenizer: optional-member-expression', (t) => {
    t.print(fixture.optionalMemberExpression);
    t.end();
});

test('printer: tokenizer: optional-member-expression: parens', (t) => {
    t.print(fixture.optionalMemberExpressionParens);
    t.end();
});

test('printer: tokenizer: member-expression: nested', (t) => {
    t.print(fixture.memberExpressionNested);
    t.end();
});

test('printer: tokenizer: member-expression: object', (t) => {
    t.print(fixture.memberExpressionObject);
    t.end();
});

test('printer: tokenizer: member-expression: chain: if', (t) => {
    t.print(fixture.memberExpressionChainIf);
    t.end();
});

test('printer: tokenizer: member-expression: Assignment', (t) => {
    t.print(fixture.memberExpressionAssignment);
    t.end();
});

test('printer: tokenizer: member-expression: chain: property', (t) => {
    t.print(fixture.memberExpressionChainProperty);
    t.end();
});

test('printer: tokenizer: member-expression: chain arrow', (t) => {
    t.print(fixture.memberExpressionChainArrow);
    t.end();
});

test('printer: tokenizer: member-expression: chain route', (t) => {
    t.print(fixture.memberExpressionChainRoute);
    t.end();
});

test('printer: tokenizer: member-expression: chain call', (t) => {
    t.print(fixture.memberExpressionChainCall);
    t.end();
});

test('printer: tokenizer: member-expression: chain call: property', (t) => {
    t.print(fixture.memberExpressionChainCallProperty);
    t.end();
});

test('printer: tokenizer: member-expression: transform', (t) => {
    const source = fixture.memberExpressionTransform;
    const ast = parse(source);
    
    transform(ast, {
        plugins: [
            'convert-quotes-to-backticks',
            'regexp',
        ],
    });
    
    const result = print(ast);
    const expected = fixture.memberExpressionTransformFix;
    
    t.equal(result, expected);
    t.end();
});

test('printer: tokenizer: member-expression: transform: return', (t) => {
    const source = fixture.memberExpressionReturn;
    const ast = parse(source);
    
    transform(ast, {
        plugins: ['return'],
    });
    
    const result = print(ast);
    const expected = fixture.memberExpressionReturnFix;
    
    t.equal(result, expected);
    t.end();
});

test('printer: tokenizer: member-expression: parens', (t) => {
    t.print(fixture.memberExpressionParens);
    t.end();
});

test('printer: tokenizer: member-expression: numeric literal', (t) => {
    t.print(fixture.memberExpressionNumericLiteral);
    t.end();
});

test('printer: tokenizer: member-expression: isRootPathGet: not a call', (t) => {
    const ast = parse(fixture.memberExpressionRootPathGetNotCall);
    const path = findGetMemberExpression(ast);
    const result = isRootPathGet(path);
    
    t.notOk(result);
    t.end();
});

test('printer: tokenizer: member-expression: isRootPathGet: argument, not callee', (t) => {
    const ast = parse(fixture.memberExpressionRootPathGetArgument);
    const path = findGetMemberExpression(ast);
    const result = isRootPathGet(path);
    
    t.notOk(result);
    t.end();
});
