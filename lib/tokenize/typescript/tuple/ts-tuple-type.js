export const TSTupleType = (path, {write, traverse, maybe}) => {
    const elementTypes = path.get('elementTypes');
    
    const isSame = isSameType(elementTypes);
    
    write('[');
    maybe.indent.inc(isSame);
    
    maybe.write.newline(isSame && elementTypes.length);
    const n = elementTypes.length - 1;
    
    for (const [i, elementType] of elementTypes.entries()) {
        maybe.indent(isSame);
        traverse(elementType);
        maybe.write(i < n || isSame, ',');
        maybe.write.newline(isSame);
        maybe.write.space(i < n && !isSame);
    }
    
    maybe.indent.dec(isSame);
    maybe.indent(isSame && elementTypes.length);
    write(']');
};

function isSameType(array) {
    let type;
    
    for (const current of array) {
        if (type && current.type !== type)
            return false;
        
        ({type} = current);
    }
    
    return true;
}
