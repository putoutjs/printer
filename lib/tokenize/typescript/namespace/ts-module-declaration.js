import {isNext, callWithParent} from '#is';
import {maybeDeclare} from '#maybe-declare';

const isNextParent = callWithParent(isNext);

const isLastExportInBlock = ({parentPath}) => parentPath.isExportNamedDeclaration() && parentPath.parentPath.isTSModuleBlock() && !parentPath.getNextSibling().node;

export const TSModuleDeclaration = {
    print: maybeDeclare((path, {print}) => {
        const {kind} = path.node;
        const id = path.get('id');
        
        if (id.isStringLiteral())
            print('module ');
        else if (kind === 'namespace')
            print('namespace ');
        
        print('__id');
        print.space();
        print('__body');
        
        if (isNextParent(path) || isLastExportInBlock(path))
            print.newline();
    }),
    afterSatisfy: () => [
        isNext,
    ],
    after(path, {print}) {
        print.newline();
        print.newline();
    },
};

export const TSModuleBlock = (path, {print, traverse, indent}) => {
    print('{');
    print.newline();
    indent.inc();
    
    for (const child of path.get('body')) {
        traverse(child);
    }
    
    indent.dec();
    indent();
    print('}');
};
