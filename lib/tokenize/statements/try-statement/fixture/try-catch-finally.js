async function enable() {
    try {
        a();
    } catch {
        return;
    } finally {
        b();
    }
}