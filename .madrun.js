import {run, cutEnv} from 'madrun';

const env = {
    TYPE_CHECK: 1,
    FORCE_COLOR: 1,
};

export default {
    'wisdom': () => run(['lint', 'coverage', 'test:dts']),
    'test': () => [env, `tape 'lib/**/*.spec.js' test/*.js 'rules/**/*.spec.js'`],
    'test:check': () => [env, `tape 'lib/**/*.spec.js' test/*.js 'rules/**/*.spec.js'`],
    'test:dts': () => 'check-dts test/*.ts',
    'watch:test': async () => [env, `nodemon -w lib -w test -x "${await cutEnv('test')}"`],
    'lint': () => run(['lint:redlint', 'lint:putout']),
    'lint:ai': () => 'ningen .',
    'lint:redlint': () => 'redlint fix',
    'lint:putout': () => 'putout .',
    'fresh': () => run('lint', '--fresh'),
    'fix:lint': () => run([
        'fix:lint:redlint',
        'fix:lint:putout',
    ]),
    'fix:lint:ai': () => run('lint:ai', '--fix'),
    'fix:lint:redlint': () => 'redlint fix',
    'fix:lint:putout': () => run('lint:putout', '--fix'),
    'coverage': async () => [env, `c8 ${await cutEnv('test')}`],
    'coverage:html': async () => [env, `c8 --reporter=lcov ${await cutEnv('test')}`],
    'report': () => 'c8 report --reporter=lcov',
};
