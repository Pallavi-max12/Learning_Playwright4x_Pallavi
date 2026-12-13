# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 06_Playwright_Locators\14_PW_Cura.spec.ts >> Verify error message on Cura page
- Location: tests\06_Playwright_Locators\14_PW_Cura.spec.ts:2:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByText('Login failed! Please ensure')
Expected substring: "Login failed! Please ensure the username and password are valid."
Error: Test ended.

Call log:
  - Expect "toContainText" getByText('Login failed! Please ensure') with timeout 5000ms
  - waiting for getByText('Login failed! Please ensure')
  - Test ended.

```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | test('Verify error message on Cura page', async ({page}) => {
  3  |     await page.goto("https://katalon-demo-cura.herokuapp.com/");
  4  |     const makeAppointButton = page.getByRole('link', { name: 'Make Appointment' });
  5  |     await makeAppointButton.click();
  6  | 
  7  |     const userName = page.getByLabel('Username');
  8  |     await userName.fill("John1");
  9  | 
  10 |     const password = page.getByLabel('Password');
  11 |     await password.fill("John1");
  12 | 
  13 |     const loginButton = page.getByRole('button', { name: 'Login' });
  14 |     await loginButton.click();
  15 | 
  16 |     await page.waitForTimeout(3000);
  17 | 
  18 |     const errorMessage = page.getByText('Login failed! Please ensure')
  19 |     console.log("error message", await errorMessage.innerText());
> 20 |     expect(errorMessage).toContainText("Login failed! Please ensure the username and password are valid.");
     |                          ^ Error: expect(locator).toContainText(expected) failed
  21 |     //await page.pause();
  22 | 
  23 | })
```