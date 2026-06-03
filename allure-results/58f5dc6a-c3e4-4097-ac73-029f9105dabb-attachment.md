# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: autocomplete.spec.js >> Autocomplete Page >> Select country from dropdown
- Location: tests\autocomplete.spec.js:6:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.waitFor: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.ui-menu-item div').first() to be visible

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
          - listitem [ref=e40]: / Autocomplete
      - heading "Autocomplete page for Automation Testing Practice" [level=1] [ref=e41]
      - generic [ref=e43]:
        - paragraph [ref=e44]: "Start typing:"
        - generic [ref=e45]:
          - generic [ref=e46]:
            - textbox "Country name" [active] [ref=e47]: Uni
            - generic [ref=e48]:
              - generic [ref=e49]:
                - strong [ref=e50]: Uni
                - text: ted Arab Emirates
              - generic [ref=e51]:
                - strong [ref=e52]: Uni
                - text: ted Kingdom
              - generic [ref=e53]:
                - strong [ref=e54]: Uni
                - text: ted States of America
          - button "Submit" [ref=e56] [cursor=pointer]
      - generic [ref=e58]:
        - paragraph
  - contentinfo [ref=e59]:
    - generic [ref=e64]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e65]
      - paragraph [ref=e66]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e67] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e69] [cursor=pointer]
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | const AutocompletePage = require('../pages/AutocompletePage');
  3  | 
  4  | test.describe('Autocomplete Page', () => {
  5  | 
  6  |     test('Select country from dropdown', async ({ page }) => {
  7  | 
  8  |         const auto = new AutocompletePage(page);
  9  | 
  10 |         await auto.open();
  11 | 
  12 |         await auto.typeCountry('Uni');
  13 | 
> 14 |         await auto.dropdownItems.first().waitFor({ state: 'visible' });
     |                                          ^ Error: locator.waitFor: Test timeout of 30000ms exceeded.
  15 | 
  16 |         await auto.selectFirstOption();
  17 | 
  18 |         await expect(auto.input).not.toHaveValue('');
  19 |     });
  20 | 
  21 |     test('Autocomplete dropdown appears on typing', async ({ page }) => {
  22 | 
  23 |         const auto = new AutocompletePage(page);
  24 | 
  25 |         await auto.open();
  26 | 
  27 |         await auto.typeCountry('Uni');
  28 | 
  29 |         await expect(auto.dropdownItems.first()).toBeVisible();
  30 |     });
  31 | 
  32 |     test('Selected value is applied to input', async ({ page }) => {
  33 | 
  34 |         const auto = new AutocompletePage(page);
  35 | 
  36 |         await auto.open();
  37 | 
  38 |         await auto.typeCountry('Uni');
  39 | 
  40 |         await auto.selectFirstOption();
  41 | 
  42 |         const value = await auto.input.inputValue();
  43 | 
  44 |         expect(value.length).toBeGreaterThan(0);
  45 |     });
  46 | 
  47 | });
```