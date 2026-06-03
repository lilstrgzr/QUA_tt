const { test, expect } = require('@playwright/test');
const CheckboxPage = require('../pages/CheckboxPage');

test.describe('Checkboxes Page', () => {

    test('Activate checkbox', async ({ page }) => {

        const checkboxPage = new CheckboxPage(page);

        await checkboxPage.open();

        await checkboxPage.checkbox1.check();

        await expect(checkboxPage.checkbox1).toBeChecked();
    });

    test('Deactivate checkbox', async ({ page }) => {

        const checkboxPage = new CheckboxPage(page);

        await checkboxPage.open();

        await checkboxPage.checkbox1.uncheck();

        await expect(checkboxPage.checkbox1).not.toBeChecked();
    });

    test('Toggle multiple checkboxes', async ({ page }) => {

        const checkboxPage = new CheckboxPage(page);

        await checkboxPage.open();

        await checkboxPage.checkbox1.check();
        await checkboxPage.checkbox2.check();

        await expect(checkboxPage.checkbox1).toBeChecked();
        await expect(checkboxPage.checkbox2).toBeChecked();
    });

test('Checkbox state after reload', async ({ page }) => {

    const checkboxPage = new CheckboxPage(page);

    await checkboxPage.open();

    // set known state
    await checkboxPage.checkbox1.check();
    await checkboxPage.checkbox2.uncheck();

    // verify before reload
    await expect(checkboxPage.checkbox1).toBeChecked();
    await expect(checkboxPage.checkbox2).not.toBeChecked();

    // reload page
    await page.reload();

    // IMPORTANT: state resets after reload on this site
    await expect(checkboxPage.checkbox1).not.toBeChecked();
    await expect(checkboxPage.checkbox2).toBeChecked();
    });
});