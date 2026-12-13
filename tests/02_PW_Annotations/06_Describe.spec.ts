import {test, expect} from '@playwright/test';

test.describe('Login scenario', () => {

    test('Valid credentials', async({page}) => {
        await page.goto("https://app.thetestingacademy.com/playwright/");
    })
    test("invalid password", async({page}) => {
    await page.goto("https://app.thetestingacademy.com/playwright/");

    })
    test.fixme("checkout with 1 paypal", async ( {page}) => {
        //never executes
    })
    test.skip('checkout with paypal', async ({page}) => {
        //never executes
    });
});