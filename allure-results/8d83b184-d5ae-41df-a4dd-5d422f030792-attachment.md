# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 06_Playwright_Locators\15_PW_CuraLogin.spec.ts >> Verify error message on Cura page
- Location: tests\06_Playwright_Locators\15_PW_CuraLogin.spec.ts:2:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Make Appointment' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Make Appointment' }) with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Make Appointment' })

```

```yaml
- link "":
  - /url: "#"
- navigation:
  - list:
    - link "":
      - /url: "#"
    - listitem:
      - link "CURA Healthcare":
        - /url: ./
    - listitem:
      - link "Home":
        - /url: ./
    - listitem:
      - link "Login":
        - /url: profile.php#login
- banner:
  - heading "CURA Healthcare Service" [level=1]
  - heading "We Care About Your Health" [level=3]
  - link "Make Appointment":
    - /url: ./profile.php#login
- heading "Login" [level=2]
- paragraph: Please login to make appointment.
- paragraph: Login failed! Please ensure the username and password are valid.
- text: Demo account
- textbox "Username": John Doe
- textbox "Password": ThisIsNotAPassword
- text: Username
- textbox "Username"
- text: Password
- textbox "Password"
- button "Login"
- contentinfo:
  - heading "CURA Healthcare Service" [level=4]:
    - strong: CURA Healthcare Service
  - paragraph: Atlanta 550 Pharr Road NE Suite 525 Atlanta, GA 30305
  - list:
    - listitem:  (678) 813-1KMS
    - listitem:
      - text: 
      - link "info@katalon.com":
        - /url: mailto:info@katalon.com
  - list:
    - listitem:
      - link "":
        - /url: "#"
    - listitem:
      - link "":
        - /url: "#"
    - listitem:
      - link "":
        - /url: "#"
  - separator
  - paragraph: Copyright © CURA Healthcare Service 2026
  - link "":
    - /url: "#top"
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
  17 |     const makeAppHeading = page.getByRole('heading', { name: 'Make Appointment' });
> 18 |     await expect(makeAppHeading).toBeVisible();
     |                                  ^ Error: expect(locator).toBeVisible() failed
  19 | });
  20 | 
```