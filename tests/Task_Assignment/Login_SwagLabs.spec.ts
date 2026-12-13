import { test, expect } from '@playwright/test';
test('Verify Swag Labs login page', async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    const userName = page.getByPlaceholder('Username');
    await userName.fill("standard_user");

    const passwordBox = page.locator('#password');
    await passwordBox.fill("secret_sauce");

    const loginButton = page.getByRole('button', { name: 'Login' });
    await loginButton.click();

    await expect(page.locator('[data-test="title"]')).toHaveText('Products');


});

test('Verify Swag Labs login page with invalid credentials', async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    const userName = page.getByPlaceholder('Username');
    await userName.fill("standard_user"); 

    const passwordBox = page.locator('#password');
    await passwordBox.fill("invalid_password");

    const loginButton = page.getByRole('button', { name: 'Login' });
    await loginButton.click();

     await expect(page.locator('[data-test="error"]')).toContainText("Epic sadface: Username and password do not match any user in this service");
    

});