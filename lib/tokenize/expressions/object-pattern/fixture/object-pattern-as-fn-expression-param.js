export const traverse = ({push, options = {}}) => ({});

const onReport = ({push, report}) => push(report());

const fn = ({a, b, c}) => a + b + c;

const traverseFn = function({push, options = {}}) {
    return push;
};

const matchFn = function matchToFlatDir(path, config, {readESLintConfig = _readESLintConfig} = {}) {
    return 'hello';
};