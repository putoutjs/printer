for (;;) {
    try {
        f();
    } catch {
        continue;
    }
    
    ++total;
}

function g() {
    try {
        a();
    } catch(error) {
        b();
    }
    
    try {
        c();
    } catch {}
    
    d();
}