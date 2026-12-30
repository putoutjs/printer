async function f() {
    const removed = await this
        .tokens
        .where(kind === 'reset' ? {
            userId: found.userId,
            kind,
        } : {
            tokenHash,
        })
        .delete();
}