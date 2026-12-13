# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Task_Assignment\04_bStackdemoLogin.spec.ts >> Verify Login funtionality of bStackdemo application @epic
- Location: tests\Task_Assignment\04_bStackdemoLogin.spec.ts:5:1

# Error details

```
Error: locator.fill: Test ended.
Call log:
  - waiting for getByPlaceholder('Select Username')

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | test.use({ screenshot: 'on', video: 'off', trace: 'on' });
  3  | //testingisfun99
  4  | 
  5  | test("Verify Login funtionality of bStackdemo application @epic", async ({ page }) => {
  6  |     await page.goto('https://bstackdemo.com/signin');
  7  | 
  8  |     await test.step("Step1: Login to the application", async () => {
  9  | 
> 10 |         page.getByText("Select Username").fill("demouser");
     |                                                  ^ Error: locator.fill: Test ended.
  11 |         page.getByText("Select Password").fill("testingisfun99");
  12 |         page.locator("//button[@id='login-btn']").click();
  13 |   
  14 | })
  15 | await page.pause();
  16 | });
  17 | 
```