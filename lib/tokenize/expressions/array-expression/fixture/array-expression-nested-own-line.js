export const filter = createTypeChecker([
    ['-: node.key.name', '!=', 'type'],
    [
        '+: parentPath.parentPath.parentPath.node.key.name',
        '=',
        'errors',
    ],
]);

const a = new Map([
    [
        OWN, {
            covered: 1,
        },
    ],
    [
        OTHER, {
            covered: 2,
        },
    ],
]);

const expected = [
    'Choose formatter',
    ['dump'], {
        autofocus: false,
    }];

const bundle = [
    [
        '__:modules/__',
        [
            'view.css',
            'terminal.css',
            'config.css',
            'help.css',
            'user-menu.css',
        ],
    ],
];

const pairs = [[1, 2], 3];