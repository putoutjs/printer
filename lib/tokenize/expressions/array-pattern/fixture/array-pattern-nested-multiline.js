async function f() {
    const [error, [
        file,
        path,
        link,
        pathLink,
    ]] = await tryToCatch(Files.get, names);
    
    if (error)
        return error;
}