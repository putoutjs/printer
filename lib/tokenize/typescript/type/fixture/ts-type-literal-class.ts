class A {
    ngOnInit() {
        this.http.get<{icon: string}>('/api/icon').subscribe(({icon}) => this.icon.set(icon));
    }
}