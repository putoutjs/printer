async function enable() {
    try {
        a();
    } catch {
        return;
    } finally {
        b();
    }
    
    if (x)
        return;
}