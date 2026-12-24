import {isNext} from '#is';
import {printParams} from '#params';
import {maybeDeclare} from '#maybe-declare';

const isInsideDefaultExport = (path) => {
    return path.parentPath.isExportDefaultDeclaration();
};

const isInsideNamedExport = (path) => {
    return path.parentPath.isExportNamedDeclaration();
};

export const TSDeclareFunction = {
    beforeIf: (path) => !isInsideNamedExport(path),
    before: (path, {indent}) => {
        indent();
    },
    print: maybeDeclare((path, printer, semantics) => {
        const {print} = printer;
        
        print('function ');
        print('__id');
        
        printParams(path, printer, semantics);
        
        const {returnType} = path.node;
        
        if (returnType) {
            print(':');
            print.space();
            print('__returnType');
        }
    }),
    afterIf: (path) => !isInsideDefaultExport(path),
    after: (path, {print}) => {
        print(';');
        
        if (isNext(path) || isNext(path.parentPath) || isInsideNamedExport(path) || path.parentPath.isTSModuleBlock())
            print.newline();
    },
};
