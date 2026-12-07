import {test} from 'supertape';
import {montag} from 'montag';
import {
    transform,
    parse,
    putout,
} from 'putout';
import {types} from '@putout/babel';
import {
    __json,
    __filesystem,
    toJS,
} from '@putout/operator-json';
import {
    findFile,
    readFileContent,
} from '@putout/operator-filesystem';
import {matchFiles} from '@putout/operator-match-files';
import {print} from '#printer';

const {stringify} = JSON;
const {objectProperty, stringLiteral} = types;
const {keys} = Object;

test('printer: JSON', (t) => {
    const source = montag`
        __putout_processor_json({
            'hello': 'world',
        });
    `;
    
    const ast = parse(source);
    const options = {};
    const code = print(ast, options);
    
    const expected = montag`
        __putout_processor_json({
            "hello": "world"
        });\n
    `;
    
    t.equal(code, expected);
    t.end();
});

test('printer: JSON: do not mutate options', (t) => {
    const source = montag`
        __putout_processor_json({
            'hello': 'world',
        });
    `;
    
    const ast = parse(source);
    const options = {};
    const {length} = keys(options);
    
    print(ast, options);
    
    t.equal(keys(options).length, length, 'looks like options mutated');
    t.end();
});

test('printer: JSON: overrides', (t) => {
    const source = montag`
        __putout_processor_json({
            'hello': 'world',
        });
    `;
    
    const ast = parse(source);
    
    const result = print(ast, {
        format: {
            endOfFile: '',
        },
    });
    
    const expected = montag`
        __putout_processor_json({
            "hello": "world"
        });
    `;
    
    t.equal(result, expected);
    t.end();
});

test('printer: JSON: escapeSingleQuote', (t) => {
    const source = montag`
        __putout_processor_json({
            "hello": "world'abc",
        });
    `;
    
    const ast = parse(source);
    
    const result = print(ast, {
        format: {
            endOfFile: '',
        },
        semantics: {
            escapeSingleQuote: false,
        },
    });
    
    const expected = montag`
        __putout_processor_json({
            "hello": "world'abc"
        });
    `;
    
    t.equal(result, expected);
    t.end();
});

test('printer: JSON: filesystem: overrides', (t) => {
    const source = montag`
        __putout_processor_filesystem({
            'hello': 'world',
        });
    `;
    
    const ast = parse(source);
    
    const result = print(ast, {
        format: {
            endOfFile: '',
        },
    });
    
    const expected = montag`
        __putout_processor_filesystem({
            "hello": "world"
        });
    `;
    
    t.equal(result, expected);
    t.end();
});

test('printer: JSON: filesystem: double quotes', (t) => {
    const source = montag`
        __putout_processor_filesystem([
            '/',
            ['/index.js', 'import "./hello" from "world"']
        ]);
    `;
    
    const ast = parse(source);
    const result = print(ast);
    
    const expected = montag`
        __putout_processor_filesystem(["/", [
            "/index.js",
            "import \\"./hello\\" from \\"world\\""
        ]]);\n
    `;
    
    t.equal(result, expected);
    t.end();
});

test('printer: JSON: filesystem: double quotes: putout', (t) => {
    const source = montag`
        __putout_processor_filesystem([
            '/',
            ['/package.json', '{"main": "lib/index.js"}'],
        ]);
    `;
    
    const ast = parse(source);
    
    transform(ast, {
        rules: {
            'esm': 'off',
            'esm/resolve-imported-file': 'on',
        },
        plugins: ['esm'],
    });
    
    const code = print(ast);
    
    const expected = montag`
        __putout_processor_filesystem(["/", [
            "/package.json",
            "{\\"main\\": \\"lib/index.js\\"}"
        ]]);\n
    `;
    
    t.equal(code, expected);
    t.end();
});

test('printer: JSON: filesystem: one element', (t) => {
    const source = montag`
        __putout_processor_filesystem({
            "keywords": ["putout"]
        });
    `;
    
    const ast = parse(source);
    
    const code = print(ast, {
        semantics: {
            maxElementsInOneLine: 0,
        },
    });
    
    const expected = montag`
        __putout_processor_filesystem({
            "keywords": [
                "putout"
            ]
        });\n
    `;
    
    t.equal(code, expected);
    t.end();
});

test('printer: JSON: match-files: transform: printer options', (t) => {
    const plugin = {
        report: () => 'hello',
        fix: (path) => {
            const property = objectProperty(stringLiteral('hello'), stringLiteral('world'));
            
            path.node.properties.push(property);
        },
        traverse: ({push}) => ({
            [__json]: (path) => {
                const __objectPath = path.get('arguments.0');
                
                if (__objectPath.node.properties.length)
                    return;
                
                push(__objectPath);
            },
        }),
    };
    
    const source = stringify({
        type: 'directory',
        filename: '/',
        files: [{
            type: 'file',
            filename: '/tsconfig.json',
        }],
    });
    
    const jsSource = toJS(source, __filesystem);
    
    const files = {
        'tsconfig.json': {
            printer: ['putout', {
                format: {
                    indent: '  ',
                },
            }],
            plugins: [
                ['transform', plugin],
            ],
        },
    };
    
    const {code} = putout(jsSource, {
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const ast = parse(code);
    
    const [filePath] = findFile(ast, 'tsconfig.json');
    const result = readFileContent(filePath);
    
    const str = stringify({
        hello: 'world',
    }, null, 2);
    
    const expected = `${str}\n`;
    
    t.deepEqual(result, expected);
    t.end();
});
