export class ThemeService {
    constructor(
        @Inject(DB) private readonly db: Db,
        @Inject(LOG) private readonly log: Log,
    ) {}
}