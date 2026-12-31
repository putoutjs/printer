import {parse, transform} from 'putout';
import {traverse} from '@putout/babel';
import {createTest} from '#test';
import {removeLoc} from '#test/remove-loc';
import {print} from '#printer';

const {test, fixture} = createTest(import.meta.url);

test('printer: tokenizer: array-expression', (t) => {
    t.print(fixture.arrayExpression);
    t.end();
});

test('printer: tokenizer: array-expression: newline', (t) => {
    t.print(fixture.arrayExpressionNewline);
    t.end();
});

test('printer: tokenizer: array-expression: tuple-member', (t) => {
    t.print(fixture.arrayExpressionTupleMember);
    t.end();
});

test('printer: tokenizer: array-expression: tuple-call', (t) => {
    t.print(fixture.arrayExpressionTupleCall);
    t.end();
});

test('printer: tokenizer: array-expression: tuple: boolean, identifier', (t) => {
    t.print(fixture.arrayExpressionTupleBooleanIdentifier);
    t.end();
});

test('printer: tokenizer: array-expression: tuple-object', (t) => {
    t.print(fixture.arrayExpressionTupleObject);
    t.end();
});

test('printer: tokenizer: array-expression: tuple-null', (t) => {
    t.print(fixture.arrayExpressionTupleNull);
    t.end();
});

test('printer: tokenizer: array-expression: tuple: identifier, string', (t) => {
    t.print(fixture.arrayExpressionTupleIdentifierString);
    t.end();
});

test('printer: tokenizer: array-expression: tuple: list of identifier tuples', (t) => {
    const ast = parse(fixture.arrayExpressionTupleListIdentifier);
    const result = print(ast);
    
    t.equal(result, fixture.arrayExpressionTupleListIdentifierFix);
    t.end();
});

test('printer: tokenizer: array-expression: tuple: string, other', (t) => {
    t.print(fixture.arrayExpressionTupleStringMember);
    t.end();
});

test('printer: tokenizer: array-expression: object', (t) => {
    t.print(fixture.arrayExpressionObject);
    t.end();
});

test('printer: tokenizer: array-expression: plugins', (t) => {
    t.print(fixture.arrayExpressionPlugins);
    t.end();
});

test('printer: tokenizer: array-expression: plugins: couple lines', (t) => {
    const source = fixture.arrayExpressionPluginsCoupleLines;
    const ast = parse(source);
    const result = print(ast);
    const expected = fixture.arrayExpressionPluginsCoupleLinesFix;
    
    t.equal(result, expected);
    t.end();
});

test('printer: tokenizer: array-expression: tuple: string, string, number', (t) => {
    t.print(fixture.arrayExpressionTupleStringStringNumber);
    t.end();
});

test('printer: tokenizer: array-expression: tuple: string, string', (t) => {
    t.print(fixture.arrayExpressionTupleStringString);
    t.end();
});

test('printer: tokenizer: array-expression: argument', (t) => {
    t.print(fixture.arrayExpressionArgument);
    t.end();
});

test('printer: tokenizer: array-expression: call', (t) => {
    t.print(fixture.arrayExpressionCall);
    t.end();
});

test('printer: tokenizer: statement: ArrayExpression: space', (t) => {
    const ast = parse(fixture.arrayExpressionSpace);
    
    const result = print(ast, {
        format: {
            space: '',
            indent: '',
            newline: '',
            endOfFile: '',
        },
    });
    
    t.equal(result, fixture.arrayExpressionSpaceFix);
    t.end();
});

test('printer: tokenizer: statement: ArrayExpression: maxElementsInOneLine', (t) => {
    const ast = parse(fixture.arrayExpressionMaxElementsInOneLine);
    
    const result = print(ast, {
        semantics: {
            maxElementsInOneLine: 1,
        },
    });
    
    t.equal(result, fixture.arrayExpressionMaxElementsInOneLineFix);
    t.end();
});

test('printer: tokenizer: statement: ArrayExpression: maxElementsInOneLine: zero', (t) => {
    const ast = parse(fixture.arrayExpressionMaxElementsInOneLineZero);
    
    const result = print(ast, {
        semantics: {
            maxElementsInOneLine: 0,
        },
    });
    
    t.equal(result, fixture.arrayExpressionMaxElementsInOneLineZeroFix);
    t.end();
});

test('printer: tokenizer: statement: ArrayExpression: one simple', (t) => {
    t.print(fixture.arrayExpressionOneSimple);
    t.end();
});

test('printer: tokenizer: statement: ArrayExpression: spread', (t) => {
    t.print(fixture.arrayExpressionSpread);
    t.end();
});

test('printer: tokenizer: statement: ArrayExpression: spread: object', (t) => {
    t.print(fixture.arrayExpressionSpreadObject);
    t.end();
});

test('printer: tokenizer: statement: ArrayExpression: tuple: one', (t) => {
    t.print(fixture.arrayExpressionTupleOne);
    t.end();
});

test('printer: tokenizer: statement: ArrayExpression: object: tuple', (t) => {
    t.print(fixture.arrayExpressionObjectTuple);
    t.end();
});

test('printer: tokenizer: statement: ArrayExpression: ObjectExpression inside', (t) => {
    t.print(fixture.objectExpressionInsideArrayExpression);
    t.end();
});

test('printer: tokenizer: statement: ArrayExpression: no-trailing-comma', (t) => {
    t.print(fixture.arrayExpressionNoTrailingComma, {
        semantics: {
            trailingComma: false,
        },
    });
    t.end();
});

test('printer: tokenizer: array-call-four', (t) => {
    t.print(fixture.arrayCallFour);
    t.end();
});

test('printer: tokenizer: array-tuple-inside-array', (t) => {
    t.print(fixture.arrayTupleInsideArray);
    t.end();
});

test('printer: tokenizer: array-objects', (t) => {
    t.print(fixture.arrayObjects);
    t.end();
});

test('printer: tokenizer: array-spreads', (t) => {
    t.print(fixture.arraySpreads);
    t.end();
});

test('printer: tokenizer: array-object-identifier', (t) => {
    t.print(fixture.arrayObjectIdentifier);
    t.end();
});

test('printer: tokenizer: array-call-object', (t) => {
    t.print(fixture.arrayCallObject);
    t.end();
});

test('printer: tokenizer: array-tuple', (t) => {
    t.print(fixture.arrayTuple);
    t.end();
});

test('printer: tokenizer: array-sibling', (t) => {
    t.print(fixture.arraySibling);
    t.end();
});

test('printer: tokenizer: array-expression: nested', (t) => {
    t.print(fixture.arrayExpressionNested);
    t.end();
});

test('printer: tokenizer: array-expression: identifier, object', (t) => {
    t.print(fixture.arrayIdentifierObject);
    t.end();
});

test('printer: tokenizer: array-expression: spread, object', (t) => {
    t.print(fixture.arraySpreadObject);
    t.end();
});

test('printer: tokenizer: array-expression: nested: space', (t) => {
    t.print(fixture.arrayNestedSpace);
    t.end();
});

test('printer: tokenizer: array-expression: nested: object', (t) => {
    t.print(fixture.arrayNestedObject);
    t.end();
});

test('printer: tokenizer: array-expression: tuple: string inside call', (t) => {
    t.print(fixture.arrayTupleStringInsideCall);
    t.end();
});

test('printer: tokenizer: array-expression: tuple: call', (t) => {
    t.print(fixture.arrayTupleCall);
    t.end();
});

test('printer: tokenizer: array-expression: comma', (t) => {
    t.print(fixture.arrayExpressionComma);
    t.end();
});

test('printer: tokenizer: array-expression: indent', (t) => {
    const source = fixture.arrayExpressionIndent;
    const ast = parse(source);
    
    transform(ast, {
        rules: {
            'nodejs/convert-esm-to-commonjs': 'on',
        },
        plugins: [
            'nodejs',
            'putout',
            'apply-shorthand-properties',
        ],
    });
    
    const result = print(ast);
    const expected = fixture.arrayExpressionIndentFix;
    
    t.equal(result, expected);
    t.end();
});

test('printer: tokenizer: array-expression: return', (t) => {
    t.print(fixture.arrayExpressionReturn);
    t.end();
});

test('printer: tokenizer: array: middle-object', (t) => {
    t.print(fixture.arrayMiddleObject);
    t.end();
});

test('printer: tokenizer: array: nested-triple', (t) => {
    t.print(fixture.arrayNestedTriple);
    t.end();
});

test('printer: tokenizer: array: tuple: function', (t) => {
    t.print(fixture.arrayTupleFunction);
    t.end();
});

test('printer: tokenizer: array: three elements, each on its own line, with function bodies', (t) => {
    t.print(fixture.arrayThreeElementsWithFunctions);
    t.end();
});

test('printer: tokenizer: array: inside call', (t) => {
    t.print(fixture.arrayInsideCall);
    t.end();
});

test('printer: tokenizer: array: inside call: filesystem', (t) => {
    const ast = parse(fixture.arrayInsideCallFilesystem);
    
    transform(ast, {
        rules: {
            'filesystem/remove-files': ['on', {
                names: '*.swp',
            }],
        },
        plugins: ['filesystem'],
    });
    
    const result = print(ast);
    
    t.equal(result, fixture.arrayInsideCallFilesystemFix);
    t.end();
});

test('printer: tokenizer: array: long identifier', (t) => {
    t.print(fixture.arrayLongIdentifier);
    t.end();
});

test('printer: tokenizer: statement: ArrayExpression: long-identifier: maxElementLengthInOneLine', (t) => {
    const ast = parse(fixture.arrayLongIdentifierMaxElementLengthInOneLine);
    
    const result = print(ast, {
        semantics: {
            maxElementLengthInOneLine: 100,
        },
    });
    
    t.equal(result, fixture.arrayLongIdentifierMaxElementLengthInOneLine);
    t.end();
});

test('printer: tokenizer: statement: ArrayExpression: long-string-literal', (t) => {
    t.print(fixture.arrayLongStringLiteral);
    t.end();
});

test('printer: tokenizer: statement: ArrayExpression: string and object', (t) => {
    t.print(fixture.arrayStringAndObject);
    t.end();
});

test('printer: tokenizer: statement: ArrayExpression: identifier template', (t) => {
    t.print(fixture.arrayIdentifierTemplate);
    t.end();
});

test('printer: tokenizer: array-expression: tuple: string, object', (t) => {
    t.print(fixture.arrayExpressionTupleStringObject);
    t.end();
});

test('printer: tokenizer: array-expression: strings: inside call', (t) => {
    t.print(fixture.arrayStringsInsideCall);
    t.end();
});

test('printer: tokenizer: statement: ArrayExpression: one element', (t) => {
    const ast = parse(fixture.arrayOneString);
    const result = print(ast);
    
    t.equal(result, fixture.arrayOneStringFix);
    t.end();
});

test('printer: tokenizer: array-expression: long lines', (t) => {
    t.print(fixture.arrayLongLines);
    t.end();
});

test('printer: tokenizer: array-expression: nested: strings', (t) => {
    t.print(fixture.arrayNestedStrings);
    t.end();
});

test('printer: tokenizer: array-expression: tuple strings last object', (t) => {
    t.print(fixture.arrayTupleStringsLastObject);
    t.end();
});

test('printer: tokenizer: statement: ArrayExpression: call', (t) => {
    const ast = parse(fixture.arrayCall);
    const result = print(ast);
    
    t.equal(result, fixture.arrayCallFix);
    t.end();
});

test('printer: tokenizer: array-expression: hole', (t) => {
    t.print(fixture.arrayExpressionHole);
    t.end();
});

test('printer: tokenizer: array-expression: comment: line: same', (t) => {
    t.print(fixture.arrayCommentLineSame);
    t.end();
});

test('printer: tokenizer: array-expression: comment: line: last', (t) => {
    t.print(fixture.arrayCommentLineLast);
    t.end();
});

test('printer: tokenizer: array-expression: comment: line: own', (t) => {
    t.print(fixture.arrayCommentLineOwn);
    t.end();
});

test('printer: tokenizer: array-expression: comment: line: both', (t) => {
    t.print(fixture.arrayCommentLineBoth);
    t.end();
});

test('printer: tokenizer: array-expression: comment: block', (t) => {
    t.print(fixture.arrayCommentBlock);
    t.end();
});

test('printer: tokenizer: array-expression: comment: spread', (t) => {
    t.print(fixture.arrayCommentSpread);
    t.end();
});

test('printer: tokenizer: array-expression: comment: object', (t) => {
    t.print(fixture.arrayCommentObject);
    t.end();
});

test('printer: tokenizer: array-expression: comment: block: multiline', (t) => {
    t.print(fixture.arrayCommentBlockMultiline);
    t.end();
});

test('printer: tokenizer: array-expression: comment: line: same: no loc', (t) => {
    const ast = parse(fixture.arrayCommentLineSame);
    const [{declarations}] = ast.program.body;
    const [{init}] = declarations;
    
    removeLoc(init.elements);
    
    const result = print(ast);
    
    t.equal(result, `${fixture.arrayCommentLineSameNoLoc}\n`);
    t.end();
});

test('printer: tokenizer: array-expression: comment: line: end', (t) => {
    t.print(fixture.arrayCommentLineEnd);
    t.end();
});

test('printer: tokenizer: array-expression: comment: line: couple: last', (t) => {
    t.print(fixture.arrayCommentLineCoupleLast);
    t.end();
});

test('printer: tokenizer: array-expression: comment: empty', (t) => {
    t.print(fixture.arrayCommentEmpty);
    t.end();
});

test('printer: tokenizer: array-expression: comment: empty: nested', (t) => {
    t.print(fixture.arrayCommentEmptyNested);
    t.end();
});

test('printer: tokenizer: array-expression: comment: hole', (t) => {
    t.print(fixture.arrayCommentHole);
    t.end();
});

test('printer: tokenizer: array-expression: comment: block: end', (t) => {
    t.print(fixture.arrayCommentBlockEnd);
    t.end();
});

test('printer: tokenizer: array-expression: comment: block: end: multiline', (t) => {
    t.print(fixture.arrayCommentBlockEndMultiline);
    t.end();
});

test('printer: tokenizer: array-expression: comment: block: end: couple', (t) => {
    t.print(fixture.arrayCommentBlockEndCouple);
    t.end();
});

test('printer: tokenizer: array-expression: comment: block: end: same line', (t) => {
    t.print(fixture.arrayCommentBlockEndSameLine);
    t.end();
});

test('printer: tokenizer: array-expression: comments are null', (t) => {
    const source = 'const a = [1, 2];\n';
    const ast = parse(source);
    
    traverse(ast, {
        enter(path) {
            path.node.innerComments = null;
            path.node.leadingComments = null;
            path.node.trailingComments = null;
        },
    });
    
    const result = print(ast);
    
    t.equal(result, source);
    t.end();
});

test('printer: tokenize: array: comment: line: after object', (t) => {
    t.print(fixture.arrayCommentLineAfterObject);
    t.end();
});

test('printer: tokenize: array: comment: line: same line after object', (t) => {
    t.print(fixture.arrayCommentLineSameAfterObject);
    t.end();
});

test('printer: tokenizer: array-expression: nested on own line', (t) => {
    t.print(fixture.arrayExpressionNestedOwnLine);
    t.end();
});

test('printer: tokenizer: array-expression: tuple with call', (t) => {
    t.print(fixture.arrayExpressionTupleWithCall);
    t.end();
});

test('printer: tokenizer: array-expression: string after object', (t) => {
    t.print(fixture.arrayExpressionStringAfterObject);
    t.end();
});

test('printer: tokenizer: array-expression: tuple: object between strings', (t) => {
    t.print(fixture.arrayExpressionTupleObjectBetweenStrings);
    t.end();
});

test('printer: tokenizer: array-expression: identifier after object', (t) => {
    t.print(fixture.arrayExpressionIdentifierAfterObject);
    t.end();
});

test('printer: tokenizer: array-expression: tuple: member, object', (t) => {
    t.print(fixture.arrayExpressionTupleMemberObject);
    t.end();
});

test('printer: tokenizer: array-expression: tuple: last is array', (t) => {
    t.print(fixture.arrayExpressionTupleLastArray);
    t.end();
});

test('printer: tokenizer: array-expression: tuple: array of objects', (t) => {
    t.print(fixture.arrayExpressionTupleArrayOfObjects);
    t.end();
});

test('printer: tokenize: array-expression: identifier and call', (t) => {
    t.print(fixture.identifierAndCall);
    t.end();
});

test('printer: tokenize: array-expression: string, object and more', (t) => {
    t.print(fixture.stringObjectAndMore);
    t.end();
});

test('printer: tokenize: array-expression: inline with chain last', (t) => {
    t.print(fixture.chainLastInline);
    t.end();
});

test('printer: tokenize: array-expression: nested with array sibling', (t) => {
    t.print(fixture.arrayExpressionNestedSibling);
    t.end();
});

test('printer: tokenize: array: one simple', (t) => {
    const source = fixture.arrayOneSimple;
    const ast = parse(source);
    
    transform(ast, {
        plugins: [
            'type-checker',
        ],
    });
    
    const result = print(ast);
    const expected = fixture.arrayOneSimpleFix;
    
    t.equal(result, expected);
    t.end();
});
