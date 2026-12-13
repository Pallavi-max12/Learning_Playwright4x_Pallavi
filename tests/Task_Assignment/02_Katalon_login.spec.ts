import {test, Locator, expect} from '@playwright/test';
test ('Verify login katalon page', async ({page}) => {

await page.goto("https://katalon-demo-cura.herokuapp.com/");
const makeAppointmentButton: Locator = page.locator('//a[@id="btn-make-appointment"]');
await makeAppointmentButton.click();

const usernameInput: Locator = page.locator('//input[@id="txt-username"]');
await usernameInput.fill("John Doe");

const passwordInput: Locator = page.locator('//input[@id="txt-password"]');
await passwordInput.fill("ThisIsNotAPassword");

const loginButton: Locator = page.locator('//button[@id="btn-login"]');
await loginButton.click();

await page.waitForTimeout(3000);

const makeAppointHeading: Locator = page.locator('//h2[text()="Make Appointment"]');
await expect(makeAppointHeading).toBeVisible();

await expect(makeAppointHeading).toHaveText("Make Appointment");
})