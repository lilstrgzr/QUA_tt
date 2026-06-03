# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: key-presses.spec.js >> Key Presses Page >> Press Backspace key
- Location: tests\key-presses.spec.js:39:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://practice.expandtesting.com/key-presses", waiting until "load"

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
    - insertion [ref=e29]
    - paragraph [ref=e32]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e33] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e34]:
      - insertion [ref=e36]
      - generic [ref=e40]:
        - navigation "breadcrumb mb-2" [ref=e41]:
          - list [ref=e42]:
            - listitem [ref=e43]:
              - link "Home" [ref=e44] [cursor=pointer]:
                - /url: /
            - listitem [ref=e45]: / Key Presses
        - heading "Key Presses page for Automation Testing Practice" [level=1] [ref=e46]
        - paragraph [ref=e49]:
          - text: Key presses are often used to interact with a website (e.g., tab order, enter, escape, etc.).
          - text: Press a key and see what you inputted.
        - generic [ref=e51]:
          - textbox [ref=e53]
          - paragraph
      - insertion [ref=e55]
  - contentinfo [ref=e57]:
    - generic [ref=e62]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e63]
      - paragraph [ref=e64]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e65] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e67] [cursor=pointer]
```

# Test source

```ts
  1  | class KeyPressPage {
  2  |     constructor(page) {
  3  |         this.page = page;
  4  | 
  5  |         this.input = page.locator('#target');
  6  |         this.result = page.locator('#result');
  7  |     }
  8  | 
  9  |     async open() {
> 10 |         await this.page.goto('https://practice.expandtesting.com/key-presses');
     |                         ^ Error: page.goto: Test timeout of 30000ms exceeded.
  11 |     }
  12 | 
  13 |     async pressKey(key) {
  14 |         await this.page.keyboard.press(key);
  15 |     }
  16 | }
  17 | 
  18 | module.exports = KeyPressPage;
```