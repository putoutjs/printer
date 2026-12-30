import {printParamDecorators} from '../../maybe/print-param-decorators.js';

const isArg = (path) => path.parentPath.isFunction();

export const AssignmentPattern = (path, printer) => {
    const {print, maybe} = printer;
    
    printParamDecorators(path, printer);
    maybe.print(shouldPrint(path), path.get('left'));
    print.space();
    print('=');
    print.space();
    print('__right');
};

function shouldPrint(path) {
    const {parentPath} = path;
    
    if (parentPath.isObjectProperty() && !parentPath.node.shorthand)
        return true;
    
    if (isArg(path))
        return true;
    
    if (parentPath.isTSParameterProperty())
        return true;
    
    return parentPath.isArrayPattern();
}
