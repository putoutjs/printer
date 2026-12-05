import {parseImportSpecifiers} from 'parse-import-specifiers';
import {isLast, isNext} from '#is';
import {printAttributes} from '#import-attributes';
import {markAfter} from '#mark';
import {
    printTrailingCommentBlock,
    printTrailingCommentLine,
} from './import-declaration-comments.js';

export {ImportAttribute} from '#import-attributes';

export const ImportDeclaration = {
    print(path, printer, semantics) {
        const {
            print,
            maybe,
            write,
            traverse,
            indent,
        } = printer;
        
        const {phase} = path.node;
        const isType = path.node.importKind === 'type';
        const specifiers = path.get('specifiers');
        
        indent();
        write('import');
        maybe.write(isType, ' type');
        maybe.write(phase, ` ${phase}`);
        
        let wasSpecifier = false;
        const n = specifiers.length - 1;
        
        const {
            defaults,
            namespaces,
            imports,
        } = parseImportSpecifiers(specifiers);
        
        maybe.write(specifiers.length, ' ');
        
        for (const spec of defaults) {
            traverse(spec.get('local'));
            maybe.write(n, ',');
            maybe.write.space(n);
        }
        
        for (const spec of namespaces) {
            write('* as ');
            traverse(spec.get('local'));
        }
        
        const otherSpecifiersCount = defaults.length + namespaces.length;
        const maxSpecifiersInOneLine = parseMaxSpecifiers(imports, otherSpecifiersCount, semantics);
        const importsCount = imports.length - 1;
        
        for (const [index, spec] of imports.entries()) {
            const last = index === importsCount;
            const notLast = !last;
            
            const {imported, local} = spec.node;
            
            indent.inc();
            
            maybe.write(!wasSpecifier, '{');
            maybe.write.breakline(importsCount >= maxSpecifiersInOneLine);
            
            wasSpecifier = true;
            
            if (spec.node.importKind === 'type')
                write('type ');
            
            traverse(spec.get('imported'));
            
            if (imported.name !== local.name) {
                write(' as ');
                write(local.name);
            }
            
            if (importsCount < maxSpecifiersInOneLine && notLast) {
                maybe.write(n, ',');
                maybe.write.space(n);
            }
            
            if (importsCount >= maxSpecifiersInOneLine) {
                maybe.write(n, ',');
                
                const last = index === n;
                const penalty = index === n - 1;
                
                maybe.write.newline(penalty && defaults.length);
                maybe.write.newline(last);
            }
            
            indent.dec();
            maybe.write(last, '}');
        }
        
        maybe.write(specifiers.length, ' from');
        print.space();
        
        print('__source');
        printAttributes(path, printer);
        
        print(';');
        
        if (isNext(path))
            print.newline();
    },
    afterIf(path) {
        if (isLast(path))
            return false;
        
        return !path.getNextSibling().isImportDeclaration();
    },
    after(path, {print}) {
        print.newline();
        markAfter(path);
    },
};

function parseMaxSpecifiers(imports, otherSpecifiersCount, semantics) {
    const {
        maxSpecifiersInOneLine,
        maxPropertiesLengthInOneLine,
    } = semantics;
    
    for (const {node} of imports) {
        if (node.imported.name !== node.local.name)
            return 1;
        
        if (node.imported.name.length >= maxPropertiesLengthInOneLine)
            return otherSpecifiersCount ? 0 : 1;
    }
    
    return maxSpecifiersInOneLine;
}

ImportDeclaration.printTrailingCommentBlock = printTrailingCommentBlock;
ImportDeclaration.printTrailingCommentLine = printTrailingCommentLine;
