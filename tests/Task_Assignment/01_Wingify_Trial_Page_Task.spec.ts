import {test,expect} from '@playwright/test';
test('Error message on Wingify trial page', async ({page}) => {
    const email = 'abc@gmail.com';
    await page.goto("https://wingify.com/free-trial/");
    //data-qa="page-su-step1-v1-email"

    const businessEmail = page.locator('[data-qa="page-su-step1-v1-email"]');
    await businessEmail.fill(email);

    const checkbox_YesIAgree = page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox");
    await checkbox_YesIAgree.check();

    const checkbox_PolicyTerms = page.locator('[data-qa="free-trial-step1-gdpr-consent-checkboxgdpr-consent-checkbox"]');
    await checkbox_PolicyTerms.check();

    const createAccountButton = page.locator('button[data-qa="page-su-submit"]').filter({ hasText: 'Create a Free Trial Account' });
    await createAccountButton.click();

    await page.waitForTimeout(3000);

    
const errorMessage = page.locator("form[id='free-trial-step1'] div[class*='invalid-reason']");
const actualMessage = await errorMessage.innerText();
await expect(errorMessage).toBeVisible();
console.log("error message", actualMessage);
expect(actualMessage).toContain("gmail.com doesn't look like a business domain. Please use your business email.");


})