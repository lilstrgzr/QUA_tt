# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: key-presses.spec.js >> Key Presses Page >> Press Escape key
- Location: tests\key-presses.spec.js:6:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('#result')
Expected substring: "Escape"
Received string:    "You entered: ESCAPE"
Timeout: 5000ms

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('#result')
    14 × locator resolved to <p id="result" class="mt-3">You entered: ESCAPE</p>
       - unexpected value "You entered: ESCAPE"

```

```yaml
- paragraph: "You entered: ESCAPE"
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | const KeyPressPage = require('../pages/KeyPressPage');
  3  | 
  4  | test.describe('Key Presses Page', () => {
  5  | 
  6  |     test('Press Escape key', async ({ page }) => {
  7  | 
  8  |         const keyPage = new KeyPressPage(page);
  9  | 
  10 |         await keyPage.open();
  11 | 
  12 |         await keyPage.pressKey('Escape');
  13 | 
> 14 |         await expect(keyPage.result).toContainText('Escape');
     |                                      ^ Error: expect(locator).toContainText(expected) failed
  15 |     });
  16 | 
  17 |     test('Press Enter key', async ({ page }) => {
  18 | 
  19 |         const keyPage = new KeyPressPage(page);
  20 | 
  21 |         await keyPage.open();
  22 | 
  23 |         await keyPage.pressKey('Enter');
  24 | 
  25 |         await expect(keyPage.result).toContainText('Enter');
  26 |     });
  27 | 
  28 |     test('Press Control key', async ({ page }) => {
  29 | 
  30 |         const keyPage = new KeyPressPage(page);
  31 | 
  32 |         await keyPage.open();
  33 | 
  34 |         await keyPage.pressKey('Control');
  35 | 
  36 |         await expect(keyPage.result).toContainText('Control');
  37 |     });
  38 | 
  39 |     test('Press Backspace key', async ({ page }) => {
  40 | 
  41 |         const keyPage = new KeyPressPage(page);
  42 | 
  43 |         await keyPage.open();
  44 | 
  45 |         await keyPage.pressKey('Backspace');
  46 | 
  47 |         await expect(keyPage.result).toContainText('Backspace');
  48 |     });
  49 | 
  50 | });
```