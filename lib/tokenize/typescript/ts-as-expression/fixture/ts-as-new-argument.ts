const columns = new Proxy({} as Columns, {
    get: (_, key: string) => createColumn(key),
});