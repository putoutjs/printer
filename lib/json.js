import {isJSONGroup} from '@putout/operator-json';
import {createTypeChecker} from '@putout/type-checker';

export const maybeJSON = (ast, overrides) => {
    if (isASTJSON(ast))
        return {
            ...overrides,
            format: {
                ...overrides?.format,
                quote: `"`,
            },
            semantics: {
                ...overrides?.semantics,
                trailingComma: false,
                escapeSingleQuote: false,
                escapeDoubleQuote: true,
            },
        };
    
    return overrides;
};

const isASTJSON = createTypeChecker([
    ['-: program -> -'],
    ['-: program.body.length -> -'],
    ['-: program.body.0.expression -> !CallExpression'],
    ['-: program.body.0.expression.callee -> !Identifier'],
    ['+: program.body.0.expression.callee.name ->', isJSONGroup],
]);
