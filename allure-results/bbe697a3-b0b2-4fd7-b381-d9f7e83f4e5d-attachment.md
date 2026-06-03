# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: inputs.spec.js >> Inputs Page >> Fill all fields with different data types, verify output and clear
- Location: tests\inputs.spec.js:5:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('#output')
Expected substring: "Hello QA"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('#output')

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
  - insertion
  - paragraph:
    - text: Do you enjoy this platform? ❤️
    - link "Buy us a coffee":
      - /url: https://www.buymeacoffee.com/expandtesting
  - insertion
  - navigation "breadcrumb mb-2":
    - list:
      - listitem:
        - link "Home":
          - /url: /
      - listitem: / Inputs
  - heading "Web inputs page for Automation Testing Practice" [level=1]
  - paragraph: Web inputs refer to the data or information provided by users through various input mechanisms on a website. Web inputs allow users to interact with web pages, submit forms, and provide data for processing.
  - button "Display Inputs"
  - button "Clear Inputs"
  - text: "Input: Number"
  - 'spinbutton "Input: Number"'
  - text: "Input: Text"
  - 'textbox "Input: Text"': Hello QA
  - text: "Input: Password"
  - 'textbox "Input: Password"'
  - text: "Input: Date"
  - 'textbox "Input: Date"'
  - insertion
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
  2  | 
  3  | test.describe('Inputs Page', () => {
  4  | 
  5  |     test('Fill all fields with different data types, verify output and clear', async ({ page }) => {
  6  | 
  7  |         await page.goto('https://practice.expandtesting.com/inputs');
  8  | 
  9  |         // Берём именно текстовый input (иначе strict mode error)
  10 |         const input = page.locator('#input-text');
  11 |         const output = page.locator('#output');
  12 | 
  13 |         // =========================
  14 |         // 1. TEXT
  15 |         // =========================
  16 |         await input.fill('Hello QA');
  17 |         await expect(input).toHaveValue('Hello QA');
> 18 |         await expect(output).toContainText('Hello QA');
     |                              ^ Error: expect(locator).toContainText(expected) failed
  19 | 
  20 |         // =========================
  21 |         // 2. NUMBERS
  22 |         // =========================
  23 |         await input.fill('123456');
  24 |         await expect(input).toHaveValue('123456');
  25 |         await expect(output).toContainText('123456');
  26 | 
  27 |         // =========================
  28 |         // 3. SPECIAL CHARACTERS
  29 |         // =========================
  30 |         await input.fill('!@#$%^&*()');
  31 |         await expect(input).toHaveValue('!@#$%^&*()');
  32 |         await expect(output).toContainText('!@#$%^&*()');
  33 | 
  34 |         // =========================
  35 |         // 4. LONG TEXT
  36 |         // =========================
  37 |         const longText = 'Lorem ipsum '.repeat(5);
  38 |         await input.fill(longText);
  39 |         await expect(input).toHaveValue(longText);
  40 |         await expect(output).toContainText('Lorem ipsum');
  41 | 
  42 |         // =========================
  43 |         // 5. CLEAR FIELDS
  44 |         // =========================
  45 |         await input.fill('');
  46 |         await expect(input).toHaveValue('');
  47 | 
  48 |         // иногда output остаётся — проверяем что input реально очищен
  49 |         await expect(input).toBeEmpty;
  50 |     });
  51 | 
  52 | });
```