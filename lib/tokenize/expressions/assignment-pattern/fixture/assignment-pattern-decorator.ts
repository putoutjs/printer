class A {
    suggest(
        @Query('q') query = '',
        @Query() {limit} = {},
        @Body() {name},
    ) {}
}