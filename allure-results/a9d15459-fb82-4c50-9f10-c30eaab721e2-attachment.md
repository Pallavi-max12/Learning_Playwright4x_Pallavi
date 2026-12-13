# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 05_Locator_Commands\11_Project_VWO.spec.ts >> Verify the error message in Wingify
- Location: tests\05_Locator_Commands\11_Project_VWO.spec.ts:5:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('#js-notification-box-msg')
Expected substring: "Your email, password, IP address or location did not match"
Error: Test ended.

Call log:
  - Expect "toContainText" locator('#js-notification-box-msg') with timeout 5000ms
  - waiting for locator('#js-notification-box-msg')
  - Test ended.

```

# Test source

```ts
  1  | // Task 1- https://app.wingify.com, enter username,password, click submit.
  2  | // Capture the error message and verify.
  3  | 
  4  | import { test, expect } from '@playwright/test';
  5  | test('Verify the error message in Wingify', async ({ page }) => {
  6  |     await page.goto('https://app.wingify.com/#/login');
  7  | 
  8  |     //Css Selector -> id -> #Value
  9  |     let userInput =page.locator("#login-username");
  10 |     await userInput.fill('abc@gmail.com');
  11 | 
  12 |     let userPassword =page.locator("#login-password");
  13 |     await userPassword.fill('abc123');
  14 | 
  15 |     let signInButton = page.locator("#js-login-btn");
  16 |     await signInButton.click();
  17 | 
  18 |     await page.waitForTimeout(3000);
  19 | 
  20 |     let error_element = page.locator("#js-notification-box-msg");
  21 |     let errorMessage = await error_element.innerText();
  22 |     console.log("Error Message is : " + errorMessage);
  23 | // Assertion - Verify
> 24 |     expect(error_element).toContainText("Your email, password, IP address or location did not match");
     |                           ^ Error: expect(locator).toContainText(expected) failed
  25 | 
  26 | });
```