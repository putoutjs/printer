const a = files
    .filter(filterOutDotFiles({
        showDotFiles,
    }))
    .join('');