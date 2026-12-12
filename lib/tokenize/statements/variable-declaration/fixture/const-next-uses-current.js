const $ = cheerio.load(html);
const el = $('[data-name="js-file-Li4="]');

const result = el
    .find('[data-name="js-name"]')
    .text();

const infoFiles = Info.files || [];

const files = infoFiles
    .filter(notParent)
    .map(parse);