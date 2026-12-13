import {test, expect} from '@playwright/test';
test ("Verify", async ({page }) => {});

test.skip("checkout with PayPal", async ({page}) => {
    //never executed
});

// Use test.only(...) temporarily to focus a test; remove .only before committing.

test("Login as Pamod", async ({page})=>{
    //This runs with the rest of the suite, including on CI.
});

test.fail("Cart Total is wrong", async()=> {
    expect(90).toBe(100); // this actually return 90
});

test.fixme("Upload 2 GB file", async() => {
    //skipped but flagged as need fixing
});

test('Full regression report', async() => {
    test.slow();
    console.log(test.info().timeout);
});

test('mobile layout', async({page, browserName}) => {
    test.fixme(browserName === 'webkit', 'Safari renders menu wrong');

    await page.goto("https://sdet.live");
});
