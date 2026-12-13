import {test, expect} from '@playwright/test';
test("TTA Cart locked_out_user", async ( {page}) => {

    await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");

    const userName = page.getByRole('textbox', { name: 'Username' });
    await userName.fill("locked_out_user");

    const passwordBox = page.getByRole('textbox', { name: 'Password' });
    await passwordBox.fill("tta_secret");

    const loginButton = page.getByText('Login');
    await loginButton.click();

    const error_msg = await page.getByRole('alert').textContent();
    expect(error_msg).toContain("Epic sadface: Sorry, this user has been locked out.");
    //await page.pause();

});