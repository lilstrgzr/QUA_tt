const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test.describe('Login Page', () => {

    test('Successful login with valid credentials', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.open();

        await loginPage.login(
            'practice',
            'SuperSecretPassword!'
        );

        await expect(page).toHaveURL(/secure/);
        await expect(loginPage.alertMessage)
            .toContainText('You logged into a secure area!');
    });

    test('Login with invalid username and valid password', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.open();

        await loginPage.login(
            'wrongUser',
            'SuperSecretPassword!'
        );

        await expect(loginPage.alertMessage)
            .toContainText('invalid');
    });

    test('Login with valid username and invalid password', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.open();

        await loginPage.login(
            'practice',
            'wrongPassword'
        );

        await expect(loginPage.alertMessage)
            .toContainText('invalid');
    });

    test('Login with empty username and password', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.open();

        await loginPage.login('', '');

        await expect(loginPage.alertMessage)
            .toBeVisible();
    });

});