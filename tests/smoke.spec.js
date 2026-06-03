const { test, expect } = require('@playwright/test');

test('Open main page', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com');

  await expect(page).toHaveTitle(/Practice/);
});