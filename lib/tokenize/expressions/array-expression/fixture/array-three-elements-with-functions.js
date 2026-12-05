exec.series([
    DOM.loadSocket,
    async (callback) => {
        if (config('dropbox'))
            return callback();
        
        const {prefix, prefixSocket} = CloudCmd;
        
        await loadAll();
        await initOperations(prefix, prefixSocket, callback);
    },
    (callback) => {
        Loaded = true;
        Images.hide();
        callback();
    },
], callback);