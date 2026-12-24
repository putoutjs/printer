transform(ast, {
    plugins: [
        ['rename-files', renameFiles({
            mask: '*.spec.*',
            from: 'spec',
        })],
    ],
});