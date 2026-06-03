# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: autocomplete.spec.js >> Autocomplete Page >> Dropdown appears after typing
- Location: tests\autocomplete.spec.js:21:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForSelector: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('ul.ui-menu li div') to be visible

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
  1  | class AutocompletePage {
  2  |     constructor(page) {
  3  |         this.page = page;
  4  | 
  5  |         this.input = page.locator('#country');
  6  | 
  7  |         this.dropdownItems = page.locator('ul.ui-menu li div');
  8  |     }
  9  | 
  10 |     async open() {
  11 |         await this.page.goto('https://practice.expandtesting.com/autocomplete');
  12 |     }
  13 | 
  14 |     async type(text) {
  15 |         await this.input.fill(text);
  16 |     }
  17 | 
  18 |     async waitDropdown() {
> 19 |         await this.page.waitForSelector('ul.ui-menu li div', {
     |                         ^ Error: page.waitForSelector: Test timeout of 30000ms exceeded.
  20 |             state: 'visible',
  21 |             timeout: 15000
  22 |         });
  23 |     }
  24 | 
  25 |     async selectByText(text) {
  26 |         await this.page
  27 |             .locator('ul.ui-menu li div', { hasText: text })
  28 |             .first()
  29 |             .click();
  30 |     }
  31 | }
  32 | 
  33 | module.exports = AutocompletePage;
```