test('time', (t) => {
    const {rules: [{
        report,
        visit,
    }]} = run('const a = 5', plugin);
    
    t.end();
});

const {list: [first, second]} = a;

function parseValue(a) {
    if (isArray(a) && a[0]) {
        const [{
            type,
            name,
            value,
        }] = a;
        
        return value;
    }
}