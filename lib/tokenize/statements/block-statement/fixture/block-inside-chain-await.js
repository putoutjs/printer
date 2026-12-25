await expect
    .poll(async () => {
        return false;
    })
    .toBe(true);

await modal
    .locator('a')
    .evaluate((element) => {
        element.checked = true;
    });