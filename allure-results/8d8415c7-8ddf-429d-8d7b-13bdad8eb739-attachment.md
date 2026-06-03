# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: forgot-password.spec.js >> Forgot Password Page >> Valid email submission
- Location: tests\forgot-password.spec.js:6:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('#confirmation-alert')
Timeout: 5000ms
- Expected substring  - 1
+ Received string     + 7

- email sent
+
+       
+         An e-mail has been sent to you which explains how to reset your
+         password.
+       
+
+     

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('#confirmation-alert')
    14 × locator resolved to <div role="alert" id="confirmation-alert" class="alert alert-info">…</div>
       - unexpected value "
      
        An e-mail has been sent to you which explains how to reset your
        password.
      

    "

```

```yaml
- alert:
  - paragraph: An e-mail has been sent to you which explains how to reset your password.
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | const ForgotPasswordPage = require('../pages/ForgotPasswordPage');
  3  | 
  4  | test.describe('Forgot Password Page', () => {
  5  | 
  6  |     test('Valid email submission', async ({ page }) => {
  7  | 
  8  |         const forgot = new ForgotPasswordPage(page);
  9  | 
  10 |         await forgot.open();
  11 | 
  12 |         await forgot.submitEmail('test@example.com');
  13 | 
  14 |         await expect(forgot.message).toBeVisible();
> 15 |         await expect(forgot.message).toContainText('email sent');
     |                                      ^ Error: expect(locator).toContainText(expected) failed
  16 |     });
  17 | 
  18 |     test('Invalid email without @', async ({ page }) => {
  19 | 
  20 |         const forgot = new ForgotPasswordPage(page);
  21 | 
  22 |         await forgot.open();
  23 | 
  24 |         await forgot.submitEmail('testexample.com');
  25 | 
  26 |         await expect(forgot.message).toBeVisible();
  27 |     });
  28 | 
  29 |     test('Invalid email without domain', async ({ page }) => {
  30 | 
  31 |         const forgot = new ForgotPasswordPage(page);
  32 | 
  33 |         await forgot.open();
  34 | 
  35 |         await forgot.submitEmail('test@');
  36 | 
  37 |         await expect(forgot.message).toBeVisible();
  38 |     });
  39 | 
  40 |     test('Empty email field validation', async ({ page }) => {
  41 | 
  42 |         const forgot = new ForgotPasswordPage(page);
  43 | 
  44 |         await forgot.open();
  45 | 
  46 |         await forgot.submitEmail('');
  47 | 
  48 |         await expect(forgot.message).toBeVisible();
  49 |     });
  50 | 
  51 | });
```