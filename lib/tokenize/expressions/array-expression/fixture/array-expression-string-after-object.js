run({
    valid: [
        `const a = 1;`,
        `const b = 2;`,
        `const c = 3;`,
        `const d = 4;`, {
            code: `a`,
            options: [{
                maxLength: 30,
            }],
        }, `import process, {hrtime} from 'node:process';`,
    ],
});