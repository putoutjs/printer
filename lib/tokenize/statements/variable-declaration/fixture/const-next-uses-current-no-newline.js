const volume = {
    '/hello.txt': 'world',
};

const vol = Volume.fromJSON(volume, '/');
const unionFS = ufs
    .use(vol)
    .use(fs);