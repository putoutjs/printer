const context = {
    syscall,
    path: innerPath,
};

const name = segments.at(-1);
const dir = segments
    .slice(0, -1)
    .join('/');

fn(context, name, dir);
