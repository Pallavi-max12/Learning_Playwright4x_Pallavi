import { test, expect } from '@playwright/test';

test.use({ screenshot: 'on', video: 'off', trace: 'on' });

test("Verify Login funtionality of bStackdemo application", async ({ page }) => {
    await page.goto('https://bstackdemo.com/signin');

    await test.step("Step1: Login to the application", async () => {
        await page.getByText('Select Username', { exact: true }).click();
        await page.locator('#react-select-2-input').fill('demouser');
        await page.keyboard.press('Enter');

        await page.getByText('Select Password', { exact: true }).click();
        await page.locator('#react-select-3-input').fill('testingisfun99');
        await page.keyboard.press('Enter');

        await page.getByRole('button', { name: 'Log In' }).click();

        await expect(page).toHaveURL(/\?signin=true/);
        await expect(page.getByText('demouser', { exact: true })).toBeVisible();
    });
});
