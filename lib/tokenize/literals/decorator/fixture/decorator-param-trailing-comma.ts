export class ThemeService {
    constructor(
        @Inject(DB) private readonly db: Db,
    ) {}
}