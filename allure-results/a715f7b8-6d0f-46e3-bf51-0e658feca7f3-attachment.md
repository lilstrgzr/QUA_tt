# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkbox.spec.js >> Checkboxes Page >> Checkbox state after reload
- Location: tests\checkbox.spec.js:41:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://practice.expandtesting.com/checkboxes", waiting until "load"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
    - generic [ref=e28]:
      - insertion
    - paragraph [ref=e30]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e31] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e32]:
      - generic:
        - insertion
      - generic [ref=e35]:
        - navigation "breadcrumb mb-2" [ref=e36]:
          - list [ref=e37]:
            - listitem [ref=e38]:
              - link "Home" [ref=e39] [cursor=pointer]:
                - /url: /
            - listitem [ref=e40]: / Checkboxes
        - heading "Sample Checkboxes page for practice test automation" [level=1] [ref=e41]
        - generic [ref=e43]:
          - paragraph [ref=e44]:
            - text: This page provides sample checkboxes for practice test automation.
            - text: Checkboxes are commonly used in both web and mobile applications to allow users to enable or disable various options and features.
          - paragraph [ref=e45]: You can use this checkboxes page for practicing test automation with Selenium or other tools like Playwright, Cypress, etc.
        - generic [ref=e46]:
          - checkbox "Checkbox 1" [ref=e47]
          - generic [ref=e48]: Checkbox 1
        - generic [ref=e49]:
          - checkbox "Checkbox 2" [checked] [ref=e50]
          - generic [ref=e51]: Checkbox 2
      - generic:
        - insertion
  - contentinfo [ref=e52]:
    - generic [ref=e57]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e58]
      - paragraph [ref=e59]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e60] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
```

# Test source

```ts
  1  | class CheckboxPage {
  2  |     constructor(page) {
  3  |         this.page = page;
  4  | 
  5  |         this.checkbox1 = page.locator('input[type="checkbox"]').nth(0);
  6  |         this.checkbox2 = page.locator('input[type="checkbox"]').nth(1);
  7  |     }
  8  | 
  9  |     async open() {
> 10 |         await this.page.goto('https://practice.expandtesting.com/checkboxes');
     |                         ^ Error: page.goto: Test timeout of 30000ms exceeded.
  11 |     }
  12 | 
  13 |     async toggleFirst() {
  14 |         await this.checkbox1.click();
  15 |     }
  16 | 
  17 |     async toggleSecond() {
  18 |         await this.checkbox2.click();
  19 |     }
  20 | }
  21 | 
  22 | module.exports = CheckboxPage;
```