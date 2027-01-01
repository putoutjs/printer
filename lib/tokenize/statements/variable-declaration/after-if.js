import {types} from '@putout/babel';
import {createTypeChecker} from '@putout/type-checker';
import {
    exists,
    callWithNext,
    isCoupleLines,
    isInsideBlock,
    isLast,
    isNewlineBetweenSiblings,
    isNext,
    callWithPrev,
} from '#is';
import {isNewlineAfterSemicolon} from './is.js';

const isReferencePath = (path) => (name) => path.scope.getBinding(name).referencePaths;

const {
    isIfStatement,
    isFunctionDeclaration,
    isVariableDeclaration,
    isExpressionStatement,
    isAssignmentExpression,
    isFunction,
} = types;

const issLessThenThree = (a) => a < 3;
const callWithExpression = (fn) => (path) => fn(path.node.expression);

const isTwoLinesDifferenceWithPrev = (path) => {
    const prev = path.getPrevSibling();
    return path.node.loc?.start.line === prev.node?.loc?.start?.line + 2;
};

const isInsideBlockWithLessThenThreeSiblings = createTypeChecker([
    ['-: parentPath -> !BlockStatement'],
    ['+: parentPath.node.body.length', issLessThenThree],
]);

const notLastPrevVarNotNextVar = createTypeChecker([
    ['-: -> !', callWithPrev(exists)],
    ['-', isTwoLinesDifferenceWithPrev],
    ['-', isLast],
    ['-: -> !', callWithPrev(isVariableDeclaration)],
    ['+: -> !', callWithNext(isVariableDeclaration)],
]);

const isChainOnNewLine = ({node}) => {
    const {object, property} = node.declarations[0].init.callee;
    return property.loc?.start.line > object.loc?.end.line;
};

const isBrokenChain = createTypeChecker([
    ['-: node.declarations.0.init -> !CallExpression'],
    ['-: node.declarations.0.init.callee -> !MemberExpression'],
    ['+', isChainOnNewLine],
]);

const isNextUsesCurrent = (path) => {
    const next = path.getNextSibling();
    const references = Object
        .keys(path.getBindingIdentifiers())
        .flatMap(isReferencePath(path));
    
    for (const reference of references) {
        if (reference.isDescendant(next))
            return true;
    }
    
    return false;
};

const isSingleLineBeforeMultilineVar = createTypeChecker([
    ['-: -> !', callWithNext(isVariableDeclaration)],
    ['-: node.declarations.0.init', isFunction],
    ['-', isCoupleLines],
    ['-: -> !', callWithNext(isCoupleLines)],
    ['-: -> !', callWithNext(isBrokenChain)],
    ['+: -> !', isNextUsesCurrent],
    ['+: -> !', isNewlineBetweenSiblings],
]);

const isNoPrevAndNextConst = createTypeChecker([
    ['-: ->', callWithPrev(exists)],
    ['+', callWithNext(isVariableDeclaration)],
]);

const isNextCoupleLines = createTypeChecker([
    ['-', isNoPrevAndNextConst],
    ['-', isTwoLinesDifferenceWithPrev],
    ['+', callWithNext(isCoupleLines)],
]);

const noNextParentBlock = createTypeChecker([
    ['-', isNext],
    ['+', isInsideBlock],
]);

const notLastCoupleLines = createTypeChecker([
    ['-', isLast],
    ['+', isCoupleLines],
]);

const isNextAssign = createTypeChecker([
    ['-: -> !', callWithNext(isExpressionStatement)],
    ['-', isInsideBlockWithLessThenThreeSiblings],
    ['+', callWithNext(callWithExpression(isAssignmentExpression))],
]);

const skipAfter = createTypeChecker([
    ['-: parentPath -> !', isLast],
    ['+: -> !', isInsideBlock],
]);

export const afterIf = createTypeChecker([
    ['-', skipAfter],
    ['-', isSingleLineBeforeMultilineVar],
    ['+', callWithNext(isIfStatement)],
    ['+', callWithNext(isFunctionDeclaration)],
    ['+', noNextParentBlock],
    ['+', notLastCoupleLines],
    ['+', isNextAssign],
    ['+', isNextCoupleLines],
    ['+', notLastPrevVarNotNextVar],
    ['+', isNewlineBetweenSiblings],
    ['+: parentPath -> ExportNamedDeclaration'],
    ['+: parentPath -> TSModuleBlock'],
]);

export const isIndentAfterNewline = createTypeChecker([
    ['-: -> !', isNewlineAfterSemicolon],
    ['+', afterIf],
]);
