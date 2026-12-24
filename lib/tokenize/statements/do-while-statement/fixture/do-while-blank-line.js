function f() {
    do {
        a();
    } while (b);
    
    if (c)
        return d;
}

function h() {
    a();
    
    do {
        a();
    } while (b);
    
    return d;
}

function g() {
    do {
        a();
    } while (b);
    
    return d;
}