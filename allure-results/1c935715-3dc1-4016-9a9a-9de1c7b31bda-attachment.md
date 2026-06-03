# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: forgot-password.spec.js >> Forgot Password Page >> Invalid email without domain
- Location: tests\forgot-password.spec.js:31:5

# Error details

```
Test timeout of 30000ms exceeded.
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
            - listitem [ref=e45]: / Forgot Password
        - heading "Dummy Forgot Password form page for Automation Testing Practice" [level=1] [ref=e46]
        - paragraph [ref=e47]: Example can be used for practicing the Forgot Password scenario in automated tests. An email will be sent to indicate password reset instructions
        - generic [ref=e52]:
          - generic [ref=e54]:
            - generic [ref=e55]: E-mail
            - textbox "E-mail" [ref=e56]
          - button "Retrieve password" [ref=e57] [cursor=pointer]
      - insertion [ref=e59]
  - contentinfo [ref=e61]:
    - generic [ref=e66]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e67]
      - paragraph [ref=e68]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e69] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e71] [cursor=pointer]
```