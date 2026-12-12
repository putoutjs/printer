export const RegExpLiteral = (path, {print}) => {
    const {
        raw,
        pattern,
        flags,
    } = path.node;
    
    print(raw || `/${pattern}/${flags}`);
};
