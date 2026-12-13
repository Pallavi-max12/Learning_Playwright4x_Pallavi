import {test, expect} from '@playwright/test';
test('Verify error message on Cura page', async ({page}) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    const makeAppointButton = page.getByRole('link', { name: 'Make Appointment' });
    await makeAppointButton.click();

    const userName = page.getByLabel('Username');
    await userName.fill("John Doe");

    const password = page.getByLabel('Password');
    await password.fill("ThisIsNotAPassword");

    const loginButton = page.getByRole('button', { name: 'Login' });
    await loginButton.click();

    await page.waitForTimeout(3000);
    const makeAppHeading = page.getByRole('heading', { name: 'Make Appointment' });
    await expect(makeAppHeading).toBeVisible();
});
