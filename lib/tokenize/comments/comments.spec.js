import {montag} from 'montag';
import {types} from '@putout/babel';
import {replaceWithMultiple} from '@putout/operate';
import {
    parse,
    transform,
    putout,
    template,
} from 'putout';
import {createTest} from '#test';
import {print} from '#printer';

const noop = () => {};
const {fixture, test} = createTest(import.meta.url);

const {callExpression} = types;

test('printer: tokenize: comments: top', (t) => {
    t.print(fixture.commentsTop);
    t.end();
});

test('printer: tokenize: comments: class: method', (t) => {
    t.print(fixture.commentClassMethod);
    t.end();
});

test('printer: tokenize: comments: only', (t) => {
    t.print(fixture.commentsOnly);
    t.end();
});

test('printer: tokenize: comments: leading: property', (t) => {
    t.print(fixture.commentLeadingProperty);
    t.end();
});

test('printer: comments: after', (t) => {
    t.print(fixture.commentsAfter);
    t.end();
});

test('printer: comments: couple: trailing', (t) => {
    t.print(fixture.commentCoupleTrailing);
    t.end();
});

test('printer: comments: leading: no newline', (t) => {
    const source = fixture.commentLeadingNoNewline;
    
    const ast = parse(source, {
        printer: 'putout',
    });
    
    transform(ast, {
        rules: {
            'destructuring': 'off',
            'destructuring/apply-object': 'on',
        },
        plugins: ['destructuring'],
    });
    
    const result = print(ast);
    
    t.equal(result, fixture.commentLeadingNoNewlineFix);
    t.end();
});

test('printer: comment: inside', (t) => {
    t.print(fixture.commentInside);
    t.end();
});

test('printer: comment: line', (t) => {
    t.print(fixture.commentLine);
    t.end();
});

test('printer: comment: line: multi', (t) => {
    t.print(fixture.commentLineMulti);
    t.end();
});

test('printer: comment: line: after block', (t) => {
    t.print(fixture.commentLineAfterBlock);
    t.end();
});

test('printer: comment: line: innerComments', (t) => {
    const ast = parse(fixture.commentLine, {
        printer: 'putout',
    });
    
    const code = print(ast);
    
    t.equal(code, fixture.commentLineFix);
    t.end();
});

test('printer: comment: block', (t) => {
    t.print(fixture.commentBlock);
    t.end();
});

test('printer: comment: block: interface', (t) => {
    t.print(fixture.commentBlockInterface);
    t.end();
});

test('printer: comments: no loc', (t) => {
    const source = montag`
        'use strict';
        
        const isObject = (a) => a && typeof a === 'object';
        const isString = 'x';
        
        // hello
        const fs = require('fs');
    `;
    
    const ast = parse(source);
    
    transform(ast, {
        plugins: ['nodejs'],
    });
    
    const result = print(ast);
    
    const expected = montag`
        'use strict';
        
        // hello
        const fs = require('node:fs');
        const isString = 'x';
        const isObject = (a) => a && typeof a === 'object';\n
    `;
    
    t.equal(result, expected);
    t.end();
});

test('printer: comments: no loc: recast', (t) => {
    const source = montag`
        'use strict';
        
        const isObject = (a) => a && typeof a === 'object';
        const isString = 'x';
        
        // hello
        const fs = require('fs');
    `;
    
    const ast = parse(source, {
        printer: 'recast',
    });
    
    transform(ast, {
        plugins: ['nodejs'],
    });
    
    const result = print(ast);
    
    const expected = montag`
        'use strict';
        
        // hello
        const fs = require('node:fs');
        const isString = 'x';
        const isObject = (a) => a && typeof a === 'object';\n
    `;
    
    t.equal(result, expected);
    t.end();
});

test('printer: comment-next-line', (t) => {
    t.print(fixture.commentNextLine);
    t.end();
});

test('printer: comments: empty program', (t) => {
    t.print(fixture.commentsEmptyProgram);
    t.end();
});

test('printer: comment-inline', (t) => {
    t.print(fixture.commentInline);
    t.end();
});

test('printer: comments: after directive', (t) => {
    t.print(fixture.commentsAfterDirective);
    t.end();
});

test('printer: comments-same-line-transform: transform: recast', (t) => {
    const source = fixture.commentSameLineTransform;
    
    const ast = parse(source, {
        printer: 'recast',
    });
    
    transform(ast, {
        rules: {
            'variables': 'off',
            'variables/remove-unused': 'on',
        },
        plugins: ['variables'],
    });
    
    const result = print(ast);
    
    t.equal(result, fixture.commentSameLineTransformFix);
    t.end();
});

test('printer: comments: trailing', (t) => {
    t.print(fixture.commentsTrailing);
    t.end();
});

test('printer: comments-same-line-transform: transform', (t) => {
    const source = fixture.commentSameLineTransform;
    
    const ast = parse(source, {
        printer: 'putout',
    });
    
    transform(ast, {
        rules: {
            'variables': 'off',
            'variables/remove-unused': 'on',
        },
        plugins: ['variables'],
    });
    
    const result = print(ast);
    
    t.equal(result, fixture.commentSameLineTransformFix);
    t.end();
});

test('printer: comments: beginning of a file', (t) => {
    const ast = parse('// hello', {
        printer: 'putout',
    });
    
    transform(ast, {
        plugins: [
            ['insert', {
                report: noop,
                include: () => [
                    'Program',
                ],
                filter: (path) => !path.node.extra.inserted,
                fix: (path) => {
                    path.node.extra.inserted = true;
                    path.node.body.unshift(template.ast(montag`
                        world()
                    `));
                },
            }],
        ],
    });
    
    const result = print(ast);
    
    const expected = montag`
        // hello
        world()\n
    `;
    
    t.equal(result, expected);
    t.end();
});

test('printer: comment-same-line', (t) => {
    t.print(fixture.commentSameLine);
    t.end();
});

test('printer: comment-same-line-if', (t) => {
    t.print(fixture.commentSameLineIf);
    t.end();
});

test('printer: comment: shebang-esm', (t) => {
    const {code} = putout(fixture.commentsShebangEsm, {
        printer: 'putout',
    });
    
    t.equal(code, fixture.commentsShebangEsmFix);
    t.end();
});

test('printer: comment: one-line', (t) => {
    t.print(fixture.commentOneLine);
    t.end();
});

test('printer: comment: multiline property', (t) => {
    t.print(fixture.commentMultilineProperty);
    t.end();
});

test('printer: comment: instead params', (t) => {
    t.print(fixture.commentInsteadParams);
    t.end();
});

test('printer: comment: switch', (t) => {
    t.print(fixture.commentSwitch);
    t.end();
});

test('printer: comment: class: decorator', (t) => {
    t.print(fixture.commentClassDecorator);
    t.end();
});

test('printer: comment: class', (t) => {
    t.print(fixture.commentClass);
    t.end();
});

test('printer: comment: class: body', (t) => {
    t.print(fixture.commentClassBody);
    t.end();
});

test('printer: comment: chain', (t) => {
    t.print(fixture.commentChain);
    t.end();
});

test('printer: comment: spread: property', (t) => {
    t.print(fixture.commentSpreadProperty);
    t.end();
});

test('printer: comment: trailing: line', (t) => {
    t.print(fixture.commentTrailingLine);
    t.end();
});

test('printer: comment: multiline: args', (t) => {
    t.print(fixture.commentMultilineArgs);
    t.end();
});

test('printer: comment: TSInterfaceBody', (t) => {
    t.print(fixture.commentTSInterfaceBody);
    t.end();
});

test('printer: comment: decorator', (t) => {
    t.print(fixture.commentDecorator);
    t.end();
});

test('printer: comment: variableDeclaration', (t) => {
    t.print(fixture.variableDeclaration);
    t.end();
});

test('printer: tokenize: comments: duplicate', (t) => {
    const source = fixture.commentDuplicate;
    const ast = parse(source);
    
    transform(ast, {
        rules: {
            'variables': 'off',
            'variables/remove-unused': 'on',
        },
        plugins: ['variables'],
    });
    
    const result = print(ast);
    
    t.equal(result, fixture.commentDuplicate);
    t.end();
});

test('printer: tokenize: comments: after', (t) => {
    const source = fixture.commentAfter;
    const ast = parse(source);
    
    transform(ast, {
        plugins: ['maybe'],
    });
    
    const result = print(ast);
    
    t.equal(result, fixture.commentAfterFix);
    t.end();
});

test('printer: tokenize: comments: after: newline', (t) => {
    const source = fixture.commentAfterNewline;
    const ast = parse(source);
    
    transform(ast, {
        plugins: ['maybe'],
    });
    
    const result = print(ast);
    
    t.equal(result, fixture.commentAfterNewlineFix);
    t.end();
});

test('printer: comments: parseTrailingComments: isCommentOnNextLine', (t) => {
    const source = montag`
        push([
            es,
            ax,
            di,
        ]);
        
        // --
        
        pop([
            di,
            ax,
            es,
        ]);
        
        // ---
        
        push(es);
    
    `;
    
    const ast = parse(source);
    
    transform(ast, {
        plugins: [
            ['split-stack-operations', {
                report: () => ``,
                fix: (path) => {
                    const {callee} = path.node;
                    const [first] = path.get('arguments');
                    const {elements} = first.node;
                    const nodes = [];
                    
                    for (const element of elements) {
                        nodes.push(callExpression(callee, [element]));
                    }
                    
                    replaceWithMultiple(path, nodes);
                },
                
                include: () => [
                    'push(__array)',
                    'pop(__array)',
                ],
            }],
        ],
    });
    
    const result = print(ast);
    
    const expected = montag`
        push(es);
        push(ax);
        push(di);
        // --
        pop(di);
        pop(ax);
        pop(es);
        // ---
        push(es);\n
    `;
    
    t.equal(result, expected);
    t.end();
});

test('printer: comment: multiline: arg', (t) => {
    t.print(fixture.commentMultilineArg);
    t.end();
});

test('printer: comment: before-property', (t) => {
    t.print(fixture.commentBeforeProperty);
    t.end();
});

test('printer: comment: chain: newline', (t) => {
    t.print(fixture.commentChainNewline);
    t.end();
});

test('printer: comment: logical', (t) => {
    t.print(fixture.commentLogical);
    t.end();
});

test('printer: comment: method', (t) => {
    t.print(fixture.commentMethod);
    t.end();
});

test('printer: comment: call', (t) => {
    t.print(fixture.commentCall);
    t.end();
});

test('printer: comment: block: trailing', (t) => {
    t.print(fixture.commentBlockTrailing);
    t.end();
});

test('printer: comment: block: trailing: export', (t) => {
    t.print(fixture.commentBlockTrailingExport);
    t.end();
});

test('printer: comments: trailing: no start', (t) => {
    const source = fixture.commentsTrailingNoStart;
    
    const ast = parse(source, {
        printer: 'putout',
    });
    
    transform(ast, {
        rules: {
            'nodejs/convert-esm-to-commonjs': 'on',
            'nodejs/add-missing-strict-mode': 'on',
        },
        plugins: [
            'putout',
            'nodejs',
            'destructuring',
            'apply-shorthand-properties',
            'remove-nested-blocks',
        ],
    });
    
    const result = print(ast);
    
    t.equal(result, fixture.commentsTrailingNoStartFix);
    t.end();
});

test('printer: tokenize: comments: block: reindent', (t) => {
    const source = montag`
        function hello() {
            a();
        }
    `;
    
    const ast = parse(source);
    const [fn] = ast.program.body;
    const [first] = fn.body.body;
    
    first.leadingComments = [{
        type: 'CommentBlock',
        value: '*\n          * first\n          * second\n          ',
    }];
    
    const result = print(ast);
    
    t.equal(result, fixture.commentBlockReindent);
    t.end();
});

test('printer: tokenize: comments: block: reindent: text before end', (t) => {
    const source = montag`
        function hello() {
            a();
        }
    `;
    
    const ast = parse(source);
    const [fn] = ast.program.body;
    const [first] = fn.body.body;
    
    first.leadingComments = [{
        type: 'CommentBlock',
        value: '*\n          * first\n          * second ',
    }];
    
    const result = print(ast);
    
    t.equal(result, fixture.commentBlockReindentTextBeforeEnd);
    t.end();
});

test('printer: comment: spread: line', (t) => {
    t.print(fixture.commentSpreadLine);
    t.end();
});

test('printer: comment: spread: block', (t) => {
    t.print(fixture.commentSpreadBlock);
    t.end();
});

test('printer: comment: class property: line', (t) => {
    t.print(fixture.commentClassProperty);
    t.end();
});

test('printer: comment: class property: couple', (t) => {
    t.print(fixture.commentClassPropertyCouple);
    t.end();
});

test('printer: comment: class property: block', (t) => {
    t.print(fixture.commentClassPropertyBlock);
    t.end();
});

test('printer: comment: class property: gap', (t) => {
    const ast = parse(fixture.commentClassPropertyGap);
    const result = print(ast);
    
    t.equal(result, fixture.commentClassPropertyGapFix);
    t.end();
});

test('printer: comment: class property: block: second', (t) => {
    t.print(fixture.commentClassPropertyBlockSecond);
    t.end();
});

test('printer: comment: switch: line', (t) => {
    t.print(fixture.commentSwitchLine);
    t.end();
});

test('printer: comment: switch: couple', (t) => {
    t.print(fixture.commentSwitchCouple);
    t.end();
});

test('printer: comment: switch: multiline', (t) => {
    const ast = parse(fixture.commentSwitchMultilineSource);
    const result = print(ast);
    
    t.equal(result, `${fixture.commentSwitchMultiline}\n`);
    t.end();
});

test('printer: comment: class method: line', (t) => {
    t.print(fixture.commentClassMethodLine);
    t.end();
});

test('printer: comment: class method: couple', (t) => {
    t.print(fixture.commentClassMethodCouple);
    t.end();
});

test('printer: comment: class method: block', (t) => {
    t.print(fixture.commentClassMethodBlock);
    t.end();
});

test('printer: comment: class method: private', (t) => {
    t.print(fixture.commentClassMethodPrivate);
    t.end();
});

test('printer: comment: class method: multiline', (t) => {
    const source = fixture.commentClassMethodMultiline.replaceAll('     *', '         *');
    const ast = parse(source);
    const result = print(ast);
    
    t.equal(result, `${fixture.commentClassMethodMultiline}\n`);
    t.end();
});

test('printer: comment: directive: first', (t) => {
    t.print(fixture.commentDirectiveFirst);
    t.end();
});

test('printer: comment: directive: block', (t) => {
    t.print(fixture.commentDirectiveBlock);
    t.end();
});

test('printer: comment: directive: between', (t) => {
    t.print(fixture.commentDirectiveBetween);
    t.end();
});

test('printer: comment: directive: couple', (t) => {
    t.print(fixture.commentDirectiveCouple);
    t.end();
});

test('printer: comment: directive: multiline', (t) => {
    const source = fixture.commentDirectiveMultiline.replaceAll('     *', '         *');
    const ast = parse(source);
    const result = print(ast);
    
    t.equal(result, `${fixture.commentDirectiveMultiline}\n`);
    t.end();
});

test('printer: comment: enum: line', (t) => {
    t.print(fixture.commentEnumLine);
    t.end();
});

test('printer: comment: enum: block', (t) => {
    t.print(fixture.commentEnumBlock);
    t.end();
});

test('printer: comment: enum: couple', (t) => {
    t.print(fixture.commentEnumCouple);
    t.end();
});

test('printer: comment: enum: multiline', (t) => {
    const source = fixture.commentEnumMultiline.replaceAll('     *', '         *');
    const ast = parse(source, {
        isTS: true,
    });
    
    const result = print(ast);
    
    t.equal(result, `${fixture.commentEnumMultiline}\n`);
    t.end();
});

test('printer: comment: if: block', (t) => {
    t.print(fixture.commentIfBlock);
    t.end();
});

test('printer: comment: block: after if', (t) => {
    t.print(fixture.commentBlockAfterIf);
    t.end();
});

test('printer: comment: var: couple', (t) => {
    t.print(fixture.commentVarCouple);
    t.end();
});

test('printer: comment: return: block', (t) => {
    t.print(fixture.commentReturnBlock);
    t.end();
});

test('printer: comment: import: block', (t) => {
    t.print(fixture.commentImportBlock);
    t.end();
});

test('printer: comment: var: multiline', (t) => {
    const source = fixture.commentVarMultiline.replaceAll('     *', '         *');
    const ast = parse(source);
    const result = print(ast);
    
    t.equal(result, `${fixture.commentVarMultiline}\n`);
    t.end();
});

test('printer: comment: statement: trailing: next line', (t) => {
    t.print(fixture.commentStatementTrailingNextLine);
    t.end();
});

test('printer: comment: statement: trailing: block: same line', (t) => {
    t.print(fixture.commentStatementTrailingBlockSameLine);
    t.end();
});

test('printer: comment: statement: trailing: line: no loc', (t) => {
    const ast = parse(fixture.commentStatementNoLocLine);
    
    for (const node of ast.program.body)
        delete node.loc;
    
    const result = print(ast);
    
    t.equal(result, `${fixture.commentStatementNoLocLine}\n`);
    t.end();
});

test('printer: comment: statement: trailing: block: no loc', (t) => {
    const ast = parse(fixture.commentStatementNoLocBlock);
    
    for (const node of ast.program.body)
        delete node.loc;
    
    const result = print(ast);
    
    t.equal(result, `${fixture.commentStatementNoLocBlock}\n`);
    t.end();
});

test('printer: comment: class method: trailing: line: no loc', (t) => {
    const ast = parse(fixture.commentClassMethodLine);
    const [{body}] = ast.program.body;
    
    for (const node of body.body)
        delete node.loc;
    
    const result = print(ast);
    
    t.equal(result, `${fixture.commentClassMethodLine}\n`);
    t.end();
});

test('printer: comment: class property: trailing: block: no loc', (t) => {
    const ast = parse(fixture.commentClassPropertyBlockSecond);
    const [{body}] = ast.program.body;
    
    for (const node of body.body)
        delete node.loc;
    
    const result = print(ast);
    
    t.equal(result, `${fixture.commentClassPropertyBlockSecond}\n`);
    t.end();
});

test('printer: comment: object property: trailing: line: no loc', (t) => {
    const ast = parse(fixture.commentObjectTrailingNoLoc);
    const [{expression}] = ast.program.body;
    const [property] = expression.right.properties;
    
    delete property.loc;
    
    const result = print(ast);
    
    t.equal(result, `${fixture.commentObjectTrailingNoLocFix}\n`);
    t.end();
});

test('printer: comment: block: trailing: inside member chain', (t) => {
    const ast = parse(fixture.commentBlockTrailingMemberChain);
    const result = print(ast);
    
    t.equal(result, `${fixture.commentBlockTrailingMemberChainFix}\n`);
    t.end();
});

test('printer: comment: block: trailing: inside member chain: is idempotent', (t) => {
    const out1 = print(parse(fixture.commentBlockTrailingMemberChain));
    const out2 = print(parse(out1));
    
    t.equal(out2, out1);
    t.end();
});
