import {parse, transform} from 'putout';
import {print} from '@putout/printer';
import {createTest} from '#test';

const {test, fixture} = createTest(import.meta.url);

test('printer: tokenizer: statement: expression: newline', (t) => {
    t.print(fixture.expressionNewline);
    t.end();
});

test('printer: tokenizer: statement: expression', (t) => {
    const source = fixture.expressionInsideReturn;
    const ast = parse(source);
    
    transform(ast, {
        fixCount: 1,
        plugins: [
            ['merge-return-with-next-sibling', {
                report: () => '',
                fix: ({path, nextPath}) => {
                    const {node} = nextPath;
                    
                    path.node.argument = node;
                    nextPath.remove();
                },
                traverse: ({push}) => ({
                    ReturnStatement(path) {
                        const nextPath = path.getNextSibling();
                        
                        push({
                            path,
                            nextPath,
                        });
                    },
                }),
            }],
        ],
    });
    
    const result = print(ast);
    
    t.equal(result, fixture.expressionInsideReturnFix);
    t.end();
});

test('printer: tokenizer: statement: expression: inside assign: after function', (t) => {
    t.print(fixture.expressionInsideAssignAfterFunction);
    t.end();
});

test('printer: tokenizer: statement: expression: after call: indent', (t) => {
    t.print(fixture.expressionAfterCallIndent);
    t.end();
});

test('printer: tokenizer: statement: expression: trailing comment: with boolean', (t) => {
    t.print(fixture.expressionTrailingCommentWithBoolean);
    t.end();
});

test('printer: tokenizer: statement: expression: before if', (t) => {
    const source = fixture.expressionBeforeIf;
    const ast = parse(source);
    const result = print(ast);
    
    t.equal(result, fixture.expressionBeforeIfFix);
    t.end();
});

test('printer: tokenizer: statement: expression: trailing: block: own line', (t) => {
    t.print(fixture.expressionTrailingBlockOwnLine);
    t.end();
});

test('printer: tokenizer: statement: expression: trailing: block: no loc', (t) => {
    const ast = parse(fixture.expressionTrailingBlockNoLoc);
    
    for (const node of ast.program.body)
        delete node.loc;
    
    const result = print(ast);
    
    t.equal(result, `${fixture.expressionTrailingBlockNoLocFix}\n\n`);
    t.end();
});

test('printer: tokenizer: statement: expression-statement: assignment: comment block: before if', (t) => {
    t.print(fixture.assignmentCommentBlockBeforeIf);
    t.end();
});

test('printer: tokenizer: statement: expression: trailing comment line: if: else', (t) => {
    t.print(fixture.expressionTrailingCommentLineIfElse);
    t.end();
});

test('printer: tokenizer: statement: expression: trailing comment line: if: last in block', (t) => {
    const ast = parse(fixture.expressionTrailingCommentLineIf);
    const [fn] = ast.program.body;
    const [ifStatement] = fn.body.body;
    
    [ifStatement.consequent] = ifStatement.consequent.body;
    
    const result = print(ast);
    
    t.equal(result, `${fixture.expressionTrailingCommentLineIfFix}\n`);
    t.end();
});
