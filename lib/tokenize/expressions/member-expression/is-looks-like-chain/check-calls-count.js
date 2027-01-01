import {types} from '@putout/babel';
import {createTypeChecker} from '@putout/type-checker';

const {isCallExpression} = types;

export const checkCallsCount = (path, {properties}) => {
    const calls = properties.filter(isCallExpression);
    return checkFilteredCalls(calls);
};

const isTwoCallsWithoutName = createTypeChecker([
    ['-: length -> !', '=', 2],
    ['+: 0.name -> -'],
]);

const isPathGetWithOneCall = createTypeChecker([
    ['-: length -> !', '=', 2],
    ['-: 0.name -> !', '=', 'get'],
    ['+: 0.args ->', '=', 1],
]);

const checkFilteredCalls = createTypeChecker([
    ['-', isTwoCallsWithoutName],
    ['-', isPathGetWithOneCall],
    ['+: length', '>', 1],
]);
