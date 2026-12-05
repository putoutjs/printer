export default net
    .createServer((socket) => {
        const {pid} = process;
        
        socket.end();
    })
    .listen(1337);