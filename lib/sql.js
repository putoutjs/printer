import {isSQL} from '@putout/operator-json';
import {createTypeChecker} from '@putout/type-checker';

export const maybeSQL = (ast, overrides) => {
    if (isASTSQL(ast))
        return {
            ...overrides,
            semantics: {
                ...overrides?.semantics,
                maxArgsInOneLine: 1,
            },
        };
    
    return overrides;
};

const isASTSQL = createTypeChecker([
    ['-: program -> -'],
    ['-: program.body.length -> -'],
    ['-: program.body.0.expression -> !CallExpression'],
    ['-: program.body.0.expression.callee -> !Identifier'],
    ['+: program.body.0.expression.callee.name ->', isSQL],
]);
