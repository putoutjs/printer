import {parse} from 'putout';
import {test} from 'supertape';
import {hasStringOperand} from './has-string-operand.js';

test('printer: binary-expression: has-string-operand: template literal', (t) => {
    const ast = parse('a = `b`;');
    const result = hasStringOperand(ast.program.body[0].expression.right);
    
    t.ok(result);
    t.end();
});
