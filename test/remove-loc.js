export const removeLoc = (nodes) => {
    for (const node of nodes)
        delete node.loc;
};
