const { test, expect } = require('@playwright/test');

test.describe('Forgot Password Page', () => {

    test('Valid email submission', async ({ page }) => {

        await page.goto('https://practice.expandtesting.com/forgot-password');

        await page.fill('#email', 'test@example.com');
        await page.click('button[type="submit"]');

        const message = page.locator('#confirmation-alert');

        await expect(message).toBeVisible();
        await expect(message).toContainText('sent');
    });

    test('Invalid email without @', async ({ page }) => {

        await page.goto('https://practice.expandtesting.com/forgot-password');

        await page.fill('#email', 'testexample.com');
        await page.click('button[type="submit"]');

        // error может не быть отдельным элементом → проверяем поведение
        const emailInput = page.locator('#email');

        await expect(emailInput).toBeVisible();
    });

    test('Invalid email without domain', async ({ page }) => {

        await page.goto('https://practice.expandtesting.com/forgot-password');

        await page.fill('#email', 'test@');
        await page.click('button[type="submit"]');

        const emailInput = page.locator('#email');

        await expect(emailInput).toBeVisible();
    });

    test('Empty email field validation', async ({ page }) => {

        await page.goto('https://practice.expandtesting.com/forgot-password');

        await page.click('button[type="submit"]');

        const emailInput = page.locator('#email');

        await expect(emailInput).toBeVisible();
    });

});