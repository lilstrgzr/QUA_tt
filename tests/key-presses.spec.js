const { test, expect } = require('@playwright/test');
const KeyPressPage = require('../pages/KeyPressPage');

test.describe('Key Presses Page', () => {

    test('Press Escape key', async ({ page }) => {

        const keyPage = new KeyPressPage(page);

        await keyPage.open();

        await keyPage.pressKey('Escape');

        await expect(keyPage.result).toContainText('ESCAPE');
    });

    test('Press Enter key', async ({ page }) => {

        const keyPage = new KeyPressPage(page);

        await keyPage.open();

        await keyPage.pressKey('Enter');

        await expect(keyPage.result).toContainText('ENTER');
    });

    test('Press Control key', async ({ page }) => {

        const keyPage = new KeyPressPage(page);

        await keyPage.open();

        await keyPage.pressKey('Control');

        await expect(keyPage.result).toContainText('CONTROL');
    });

    test('Press Backspace key', async ({ page }) => {

        const keyPage = new KeyPressPage(page);

        await keyPage.open();

        await keyPage.pressKey('Backspace');

        await expect(keyPage.result).toContainText('BACK_SPACE');
    });

});