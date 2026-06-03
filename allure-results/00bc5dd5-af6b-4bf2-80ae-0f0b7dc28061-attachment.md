# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: forgot-password.spec.js >> Forgot Password Page >> Invalid email without @
- Location: tests\forgot-password.spec.js:18:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('#confirmation-alert')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('#confirmation-alert')

```

```yaml
- paragraph:
  - link "PMP Practice":
    - /url: https://pmp.expandtesting.com/
  - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
- banner:
  - navigation "Main navigation":
    - link "SUT":
      - /url: /
      - 'img "Best Website for Practice Automation Testing: Free UI and REST API Examples and Apps. Using Cypress, Playwright, Selenium, WebdriverIO and Postman."'
      - text: Practice
    - list:
      - listitem:
        - button "Demos"
      - listitem:
        - link "Tools":
          - /url: /#tools
      - listitem:
        - link "Tips":
          - /url: /tips
      - listitem:
        - link "Test Cases":
          - /url: /test-cases
      - listitem:
        - link "API Testing":
          - /url: /notes/api/api-docs/
      - listitem:
        - link "About":
          - /url: /about
    - list
    - link "Free ISTQB Mock Exams":
      - /url: https://istqb.expandtesting.com/
- main:
  - paragraph:
    - text: Do you enjoy this platform? ❤️
    - link "Buy us a coffee":
      - /url: https://www.buymeacoffee.com/expandtesting
  - navigation "breadcrumb mb-2":
    - list:
      - listitem:
        - link "Home":
          - /url: /
      - listitem: / Forgot Password
  - heading "Dummy Forgot Password form page for Automation Testing Practice" [level=1]
  - paragraph: Example can be used for practicing the Forgot Password scenario in automated tests. An email will be sent to indicate password reset instructions
  - text: E-mail
  - textbox "E-mail": testexample.com
  - text: Please enter a valid email address.
  - button "Retrieve password"
- contentinfo:
  - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4]
  - paragraph:
    - text: "Version: e64cd80e | Copyright"
    - link "Expand Testing":
      - /url: https://expandtesting.com/
    - text: "2026"
- img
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
  15 |         await expect(forgot.message).toContainText('email sent');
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
> 26 |         await expect(forgot.message).toBeVisible();
     |                                      ^ Error: expect(locator).toBeVisible() failed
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