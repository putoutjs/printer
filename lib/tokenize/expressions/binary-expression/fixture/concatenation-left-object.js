const expected = stringify({
    hello: 'world',
}, null, 4) +
    '\n';

const list = [
    'x',
    
    stringify({
        formatter: 'dump',
    }) +
        '\n',
];