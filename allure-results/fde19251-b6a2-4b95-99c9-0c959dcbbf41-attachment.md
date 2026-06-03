# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: inputs.spec.js >> Inputs Page - TDD Requirements >> Should fill all inputs with different data types, verify output and clear fields
- Location: tests\inputs.spec.js:5:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.textContent: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#output')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
  - banner [ref=e6]:
    - navigation "Main navigation" [ref=e7]:
      - link "SUT" [ref=e8] [cursor=pointer]:
        - /url: /
        - 'img "Best Website for Practice Automation Testing: Free UI and REST API Examples and Apps. Using Cypress, Playwright, Selenium, WebdriverIO and Postman." [ref=e9]'
        - text: Practice
      - generic [ref=e10]:
        - list [ref=e11]:
          - listitem [ref=e12]:
            - button "Demos" [ref=e13] [cursor=pointer]
          - listitem [ref=e14]:
            - link "Tools" [ref=e15] [cursor=pointer]:
              - /url: /#tools
          - listitem [ref=e16]:
            - link "Tips" [ref=e17] [cursor=pointer]:
              - /url: /tips
          - listitem [ref=e18]:
            - link "Test Cases" [ref=e19] [cursor=pointer]:
              - /url: /test-cases
          - listitem [ref=e20]:
            - link "API Testing" [ref=e21] [cursor=pointer]:
              - /url: /notes/api/api-docs/
          - listitem [ref=e22]:
            - link "About" [ref=e23] [cursor=pointer]:
              - /url: /about
        - list
        - link "Free ISTQB Mock Exams" [ref=e24] [cursor=pointer]:
          - /url: https://istqb.expandtesting.com/
  - main [ref=e25]:
    - paragraph [ref=e30]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e31] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e35]:
      - navigation "breadcrumb mb-2" [ref=e36]:
        - list [ref=e37]:
          - listitem [ref=e38]:
            - link "Home" [ref=e39] [cursor=pointer]:
              - /url: /
          - listitem [ref=e40]: / Inputs
      - heading "Web inputs page for Automation Testing Practice" [level=1] [ref=e41]
      - generic [ref=e42]:
        - paragraph [ref=e43]:
          - text: Web inputs refer to the data or information provided by users through various input mechanisms on a website.
          - text: Web inputs allow users to interact with web pages, submit forms, and provide data for processing.
        - generic [ref=e44]:
          - button "Display Inputs" [ref=e45] [cursor=pointer]
          - button "Clear Inputs" [ref=e46] [cursor=pointer]
      - generic [ref=e48]:
        - generic [ref=e50]:
          - generic [ref=e51]: "Input: Number"
          - 'spinbutton "Input: Number" [ref=e52]': "12345"
        - generic [ref=e54]:
          - generic [ref=e55]: "Input: Text"
          - 'textbox "Input: Text" [ref=e56]': Hello QA Automation
        - generic [ref=e58]:
          - generic [ref=e59]: "Input: Password"
          - 'textbox "Input: Password" [ref=e60]': SecretPass123!
        - generic [ref=e62]:
          - generic [ref=e63]: "Input: Date"
          - 'textbox "Input: Date" [active] [ref=e64]': 2024-01-01
  - contentinfo [ref=e66]:
    - generic [ref=e71]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e72]
      - paragraph [ref=e73]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e74] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e76] [cursor=pointer]
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | test.describe('Inputs Page - TDD Requirements', () => {
  4  | 
  5  |     test('Should fill all inputs with different data types, verify output and clear fields', async ({ page }) => {
  6  | 
  7  |         await page.goto('https://practice.expandtesting.com/inputs');
  8  | 
  9  |         // =========================
  10 |         // LOCATORS (ALL INPUT FIELDS)
  11 |         // =========================
  12 |         const numberInput = page.locator('#input-number');
  13 |         const textInput = page.locator('#input-text');
  14 |         const passwordInput = page.locator('#input-password');
  15 |         const dateInput = page.locator('#input-date');
  16 | 
  17 |         const output = page.locator('#output');
  18 | 
  19 |         // =========================
  20 |         // TEST DATA (DIFFERENT TYPES)
  21 |         // =========================
  22 |         const testData = {
  23 |             number: '12345',
  24 |             text: 'Hello QA Automation',
  25 |             password: 'SecretPass123!',
  26 |             date: '2024-01-01'
  27 |         };
  28 | 
  29 |         // =========================
  30 |         // 1. FILL ALL INPUTS
  31 |         // =========================
  32 |         await numberInput.fill(testData.number);
  33 |         await textInput.fill(testData.text);
  34 |         await passwordInput.fill(testData.password);
  35 |         await dateInput.fill(testData.date);
  36 | 
  37 |         // =========================
  38 |         // 2. VERIFY INPUT VALUES
  39 |         // =========================
  40 |         await expect(numberInput).toHaveValue(testData.number);
  41 |         await expect(textInput).toHaveValue(testData.text);
  42 |         await expect(passwordInput).toHaveValue(testData.password);
  43 |         await expect(dateInput).toHaveValue(testData.date);
  44 | 
  45 |         // =========================
  46 |         // 3. VERIFY OUTPUT (SAFE CHECK)
  47 |         // =========================
  48 |         // Output на этой странице может вести себя нестабильно,
  49 |         // поэтому проверяем только если он реально обновился
> 50 |         const outputText = await output.textContent();
     |                                         ^ Error: locator.textContent: Test timeout of 30000ms exceeded.
  51 | 
  52 |         if (outputText && outputText.trim().length > 0) {
  53 |             await expect(output).toBeVisible();
  54 |         }
  55 | 
  56 |         // =========================
  57 |         // 4. CLEAR ALL FIELDS
  58 |         // =========================
  59 |         await numberInput.fill('');
  60 |         await textInput.fill('');
  61 |         await passwordInput.fill('');
  62 |         await dateInput.fill('');
  63 | 
  64 |         // =========================
  65 |         // 5. VERIFY CLEAN STATE
  66 |         // =========================
  67 |         await expect(numberInput).toHaveValue('');
  68 |         await expect(textInput).toHaveValue('');
  69 |         await expect(passwordInput).toHaveValue('');
  70 |         await expect(dateInput).toHaveValue('');
  71 |     });
  72 | 
  73 | });
```