// Task 1- https://app.wingify.com, enter username,password, click submit.
// Capture the error message and verify.

import { test, expect } from '@playwright/test';
test('Verify the error message in Wingify', async ({ page }) => {
    await page.goto('https://app.wingify.com/#/login');

    //Css Selector -> id -> #Value
    let userInput =page.locator("#login-username");
    await userInput.fill('abc@gmail.com');

    let userPassword =page.locator("#login-password");
    await userPassword.fill('abc123');

    let signInButton = page.locator("#js-login-btn");
    await signInButton.click();

    await page.waitForTimeout(3000);

    let error_element = page.locator("#js-notification-box-msg");
    let errorMessage = await error_element.innerText();
    console.log("Error Message is : " + errorMessage);
// Assertion - Verify
    expect(error_element).toContainText("Your email, password, IP address or location did not match");

});