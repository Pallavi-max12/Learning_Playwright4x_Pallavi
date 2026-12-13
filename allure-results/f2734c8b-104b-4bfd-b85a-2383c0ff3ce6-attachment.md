# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 06_Playwright_Locators\13_PW_Wingify.spec.ts >> Verify error message on Winfigy page
- Location: tests\06_Playwright_Locators\13_PW_Wingify.spec.ts:2:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'Username' })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - main "Application main content" [ref=e3]:
    - generic [ref=e5]:
      - generic [ref=e8]:
        - img "Wingify" [ref=e10]
        - paragraph [ref=e11]: Sign in to Wingify platform
        - list [ref=e14]:
          - listitem [ref=e15]:
            - generic [ref=e16] [cursor=pointer]: Email address
            - textbox "Email address" [active] [ref=e18]:
              - /placeholder: Enter email ID
          - listitem [ref=e19]:
            - generic [ref=e20] [cursor=pointer]: Password
            - generic [ref=e21]:
              - textbox "Password" [ref=e22]:
                - /placeholder: Enter password
              - button "Toggle password visibility" [ref=e23] [cursor=pointer]
          - listitem [ref=e26]:
            - button "Forgot Password?" [ref=e27] [cursor=pointer]
          - listitem [ref=e28]:
            - generic [ref=e29]: Remember me
          - listitem [ref=e35]:
            - button "Sign in" [ref=e36] [cursor=pointer]
          - listitem [ref=e38]:
            - heading "Or" [level=6] [ref=e40]
          - listitem [ref=e42]:
            - button "Sign in with Google" [ref=e44] [cursor=pointer]
          - listitem [ref=e50]:
            - button "Sign in using SSO" [ref=e51] [cursor=pointer]
          - listitem [ref=e55]:
            - button "Sign in with Passkey" [ref=e56] [cursor=pointer]
          - listitem [ref=e60]:
            - text: Don't have an account?
            - link "Start a free trial" [ref=e61] [cursor=pointer]:
              - /url: https://wingify.com/free-trial/?utm_medium=website&utm_source=login-page&utm_campaign=mof_eg_loginpage
          - listitem [ref=e62]:
            - text: By continuing, you agree to Wingify's
            - link "Privacy policy" [ref=e63] [cursor=pointer]:
              - /url: https://wingify.com/privacy-policy/?utm_medium=app&utm_source=login-page&utm_campaign=legal_privacy_login
            - text: "&"
            - link "Terms" [ref=e64] [cursor=pointer]:
              - /url: https://wingify.com/terms/?utm_medium=website&utm_source=login-page&utm_campaign=legal_terms_login
            - text: .
      - generic [ref=e66]:
        - generic [ref=e67]:
          - paragraph [ref=e68]: Agentic Experience Optimization Platform
          - heading "Make every digital experience relevant" [level=1] [ref=e69]: Make everydigital experiencerelevant
        - img "Wingify-logo" [ref=e70]
  - img [ref=e71]:
    - generic: "'"
  - textbox [aria-hidden] [ref=e89]
```

# Test source

```ts
  1  | import {expect, test} from '@playwright/test';
  2  | test ('Verify error message on Winfigy page', async ({page}) => {
  3  |     
  4  |     await page.goto("https://app.wingify.com/#/login");
  5  |     
  6  |     let userName = page.getByRole('textbox', { name: 'Username' });
> 7  |     userName.fill("admin@vwo.com");
     |              ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  8  | 
  9  |     let password = page.getByRole('textbox', {name: 'login-password'});
  10 |     password.fill("password123");
  11 | 
  12 |     let loginButton = page.getByRole('button', {name: 'login:signIn', exact:true});
  13 |     await loginButton.click();
  14 | });
```