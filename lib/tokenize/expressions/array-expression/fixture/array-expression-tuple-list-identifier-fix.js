export const filter = createTypeChecker([
    ['-: node.declaration', Boolean],
    ['-: node.specifiers.length', Boolean],
    ['+', Boolean],
]);
