import {test, expect} from '@playwright/test';
test('Verify error message on Cura page', async ({page}) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    const makeAppointButton = page.getByRole('link', { name: 'Make Appointment' });
    await makeAppointButton.click();

    const userName = page.getByLabel('Username');
    await userName.fill("John1");

    const password = page.getByLabel('Password');
    await password.fill("John1");

    const loginButton = page.getByRole('button', { name: 'Login' });
    await loginButton.click();

    await page.waitForTimeout(3000);

    const errorMessage = page.getByText('Login failed! Please ensure')
    console.log("error message", await errorMessage.innerText());
    expect(await errorMessage.innerText()).toContain("Login failed! Please ensure the username and password are valid.");
    //await page.pause();

})