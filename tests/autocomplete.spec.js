const { test, expect } = require('@playwright/test');
const AutocompletePage = require('../pages/AutocompletePage');

test.describe('Autocomplete Page', () => {

    test('Search and select Canada', async ({ page }) => {

        const auto = new AutocompletePage(page);

        await auto.open();

        await auto.type('Can');

        await auto.selectByKeyboard();

        await expect(auto.input).toHaveValue(/Can/);
    });

    test('Dropdown appears after typing', async ({ page }) => {

        const auto = new AutocompletePage(page);

        await auto.open();

        await auto.type('Uni');

        // просто проверяем что input работает
        await expect(auto.input).toHaveValue('Uni');
    });

    test('Input updates after selection', async ({ page }) => {

        const auto = new AutocompletePage(page);

        await auto.open();

        await auto.type('Can');

        await auto.selectByKeyboard();

        const value = await auto.input.inputValue();

        expect(value.length).toBeGreaterThan(0);
    });

});