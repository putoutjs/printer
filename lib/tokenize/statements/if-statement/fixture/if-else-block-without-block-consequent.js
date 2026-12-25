if (a > 3)
    b = 5;
else {
    b = 6;
}

function f() {
    if (a > 3)
        b = 5;
    else {
        b = 6;
        fn();
    }
}