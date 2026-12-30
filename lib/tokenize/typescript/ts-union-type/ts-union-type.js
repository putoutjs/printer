import {maybeParens} from '#maybe-parens';

const insideTypeDeclaration = ({parentPath}) => parentPath.isTSTypeAliasDeclaration();

export const TSUnionType = maybeParens({
    condition: (path) => {
        return path.parentPath.isTSArrayType();
    },
    print: (path, printer, {maxTypesInOneLine}) => {
        const types = path.get('types');
        const {length} = types;
        
        const insideArray = path.parentPath.isTSArrayType();
        const isSplittable = insideArray || insideTypeDeclaration(path);
        
        if (!isSplittable || length <= maxTypesInOneLine) {
            printInOneLine(types, printer);
            return;
        }
        
        printInCoupleLines(types, printer);
        
        if (insideArray)
            printer.write.breakline();
    },
});

function printInOneLine(types, {traverse, write}) {
    const n = types.length - 1;
    
    for (const [i, type] of types.entries()) {
        traverse(type);
        
        if (i < n) {
            write.space();
            write('|');
            write.space();
        }
    }
}

function printInCoupleLines(types, {traverse, write, indent}) {
    indent.inc();
    
    for (const type of types) {
        write.breakline();
        write('|');
        write.space();
        traverse(type);
    }
    
    indent.dec();
}
