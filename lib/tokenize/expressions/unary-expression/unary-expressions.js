import {isLast, isNext} from '#is';
import {maybeParens} from '#maybe-parens';
import {createTypeChecker} from '#type-checker';
import {isExponentiationBase} from '../binary-expression/maybe-parens-condition.js';
import {printArgument} from '../../comments/comments-printer/argument-comments.js';

const isWord = (a) => /^(delete|typeof|void|throw)$/.test(a);

const isSign = (a) => a === '+' || a === '-';

const isSameSign = ({node}) => node.argument.operator[0] === node.operator;

const isNestedSign = createTypeChecker([
    ['-: node.operator -> !', isSign],
    ['-: node.argument.prefix', '!=', true],
    ['+', isSameSign],
]);

const isSpaceAfterOperator = createTypeChecker([
    ['+: node.operator', isWord],
    ['+', isNestedSign],
]);

const unaryExpression = (path, printer) => {
    const {maybe, traverse} = printer;
    const {prefix, operator} = path.node;
    
    maybe.print(prefix, operator);
    maybe.print(isSpaceAfterOperator(path), ' ');
    traverse(path.get('argument'));
    maybe.print(!prefix, operator);
};

export const UnaryExpression = maybeParens({
    condition: isExponentiationBase,
    print: unaryExpression,
});

export const UpdateExpression = maybeParens(unaryExpression);

export const AwaitExpression = maybeParens((path, printer) => {
    printUnary('await', path, printer);
});

export const YieldExpression = maybeParens((path, printer) => {
    const {print, maybe} = printer;
    const {delegate} = path.node;
    
    print(`yield`);
    maybe.print(delegate, '*');
    print(' ');
    printArgument(path, printer);
});

export const ThrowStatement = (path, printer) => {
    const {
        print,
        indent,
        maybe,
    } = printer;
    
    indent();
    printUnary('throw', path, printer);
    
    print(';');
    maybe.print.newline(!isLast(path));
    maybe.print.breakline(isNext(path));
};

function printUnary(name, path, printer) {
    printer.print(`${name} `);
    printArgument(path, printer);
}
