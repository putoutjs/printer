async function enable() {
    try {
        a();
    } finally {
        b();
    }
    
    if (x)
        return;
}