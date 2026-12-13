# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 06_Playwright_Locators\13_PW_Wingify.spec.ts >> Verify error message on Winfigy page
- Location: tests\06_Playwright_Locators\13_PW_Wingify.spec.ts:2:1

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('textbox', { name: 'username' })

```

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('button', { name: 'login:signIn', exact: true })

```

# Test source

```ts
  1  | import {expect, test} from '@playwright/test';
  2  | test ('Verify error message on Winfigy page', async ({page}) => {
  3  |     
  4  |     await page.goto("https://app.wingify.com/#/login");
  5  |     
  6  |     let userName = page.getByRole('textbox', { name: 'username' });
  7  |     userName.fill("admin@vwo.com");
  8  | 
  9  |     let password = page.getByRole('textbox', {name: 'login-password'});
  10 |     password.fill("password123");
  11 | 
  12 |     let loginButton = page.getByRole('button', {name: 'login:signIn', exact:true});
> 13 |     await loginButton.click();
     |                       ^ Error: locator.click: Target page, context or browser has been closed
  14 | 
  15 |     await page.waitForTimeout(3000);
  16 | });
```