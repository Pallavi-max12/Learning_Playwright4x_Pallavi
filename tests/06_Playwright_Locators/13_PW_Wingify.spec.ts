import {expect, test} from '@playwright/test';
test ('Verify error message on Winfigy page', async ({page}) => {
    
    await page.goto("https://app.wingify.com/#/login");
    
    let userName = page.getByRole('textbox', { name: 'Email address' });
    userName.fill("admin@vwo.com");

    let password = page.getByRole('textbox', { name: 'Password' })
    password.fill("password123");

    let loginButton = page.getByRole('button', { name: 'Sign in', exact: true })
    await loginButton.click();

    await page.waitForTimeout(3000);
});