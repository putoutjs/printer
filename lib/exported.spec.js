import {createTest} from '#test';
import {visitors, maybeVisitor} from '#printer';

const {test} = createTest(import.meta.url);

test('printer: visitors: exported: visitors', async (t) => {
    const {CallExpression} = await import('./tokenize/expressions/index.js');
    
    t.equal(visitors.CallExpression, CallExpression);
    t.end();
});

test('printer: visitors: exported: maybeVisitor', async (t) => {
    const {maybeVisitor: _maybeVisitor} = await import('./tokenize/maybe/index.js');
    
    t.equal(maybeVisitor, _maybeVisitor);
    t.end();
});

test('printer: exported: params', async (t) => {
    const {printParams: printParamsOriginal} = await import('#params');
    const {printParams} = await import('@putout/printer/params');
    
    t.equal(printParams, printParamsOriginal);
    t.end();
});

test('printer: exported: return-type', async (t) => {
    const {returnType: returnTypeOriginal} = await import('#return-type');
    const {returnType} = await import('@putout/printer/return-type');
    
    t.equal(returnType, returnTypeOriginal);
    t.end();
});

test('printer: exported: type-checker', async (t) => {
    const {createTypeChecker: createTypeCheckerOriginal} = await import('@putout/type-checker');
    const {createTypeChecker} = await import('@putout/printer/type-checker');
    
    t.equal(createTypeChecker, createTypeCheckerOriginal);
    t.end();
});

test('printer: exported: type-checker: instrument', async (t) => {
    const {instrument: instrumentOriginal} = await import('@putout/type-checker/instrument');
    const {instrument} = await import('@putout/printer/type-checker/instrument');
    
    t.equal(instrument, instrumentOriginal);
    t.end();
});

test('printer: exported: type-checker: report', async (t) => {
    const {report: reportOriginal} = await import('@putout/type-checker/report');
    const {report} = await import('@putout/printer/type-checker/report');
    
    t.equal(report, reportOriginal);
    t.end();
});

test('printer: exported: type-checker: when-tests-ends', async (t) => {
    const {whenTestsEnds: whenTestsEndsOriginal} = await import('@putout/type-checker/when-tests-ends');
    const {whenTestsEnds} = await import('@putout/printer/type-checker/when-tests-ends');
    
    t.equal(whenTestsEnds, whenTestsEndsOriginal);
    t.end();
});
