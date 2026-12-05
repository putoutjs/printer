export default net
    .createServer((socket) => {
        const r = repl.start({
            input: socket,
            output: socket,
        });
        
        r.on('exit', () => {
            socket.end();
        });
        
        r.context.socket = socket;
    })
    .listen(1337);