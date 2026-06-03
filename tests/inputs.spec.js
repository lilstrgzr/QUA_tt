const { test, expect } = require('@playwright/test');

test.describe('Inputs Page - Stable Version', () => {

    test('Fill all inputs with different data types and clear fields', async ({ page }) => {

        await page.goto('https://practice.expandtesting.com/inputs');

        const numberInput = page.locator('#input-number');
        const textInput = page.locator('#input-text');
        const passwordInput = page.locator('#input-password');
        const dateInput = page.locator('#input-date');

        const data = {
            number: '12345',
            text: 'Hello QA',
            password: 'Secret123!',
            date: '2024-01-01'
        };

        // =====================
        // FILL ALL INPUTS
        // =====================
        await numberInput.fill(data.number);
        await textInput.fill(data.text);
        await passwordInput.fill(data.password);
        await dateInput.fill(data.date);

        // =====================
        // VERIFY INPUTS ONLY (STABLE)
        // =====================
        await expect(numberInput).toHaveValue(data.number);
        await expect(textInput).toHaveValue(data.text);
        await expect(passwordInput).toHaveValue(data.password);
        await expect(dateInput).toHaveValue(data.date);

        // =====================
        // CLEAR ALL INPUTS
        // =====================
        await numberInput.fill('');
        await textInput.fill('');
        await passwordInput.fill('');
        await dateInput.fill('');

        // =====================
        // VERIFY CLEARED STATE
        // =====================
        await expect(numberInput).toHaveValue('');
        await expect(textInput).toHaveValue('');
        await expect(passwordInput).toHaveValue('');
        await expect(dateInput).toHaveValue('');
    });

});