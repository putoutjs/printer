const isArrayTupleOfThree = createTypeChecker([
    ['-: parentPath.parentPath -> !ArrayExpression'],
    ['+: parentPath.parentPath.node.elements.length', '=', 3],
]);

const a = ['+: parentPath.parentPath.node.elements.length', '=', 3];