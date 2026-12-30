await bootstrapApplication(AppComponent, {
    providers: [ROUTING, provideHttpClient(withInterceptors([
        createAuthInterceptor(Session),
        createClientCacheInterceptor(Session),
    ]))],
});