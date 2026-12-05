fileTable += files
    .map((file) => {
        const name = encode(file.name);
        return name;
    })
    .join('');