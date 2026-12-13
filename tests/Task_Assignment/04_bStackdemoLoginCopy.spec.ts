import { test, expect } from '@playwright/test';

test.use({ screenshot: 'on', video: 'off', trace: 'on' });

test("Verify Login funtionality of bStackdemo application", async ({ page }) => {
    await page.goto('https://bstackdemo.com/signin');

    await test.step("Step1: Login to the application", async () => {
        await page.getByText('Select Username', { exact: true }).click();
        await page.getByText('demouser', { exact: true }).click();

        await page.getByText('Select Password', { exact: true }).click();
          await page.getByText('testingisfun99', { exact: true }).click();

        await page.getByRole('button', { name: 'Log In' }).click();

        await page.waitForTimeout(3000); 
        await expect(page).toHaveURL(/\?signin=true/);
        await expect(page.getByText('demouser', { exact: true })).toBeVisible();
        await page.screenshot({ path: "screenshotsBS/01-LoggedInSuccessfully.png" });
    });

    await test.step("Step2: Add Product, iPhone 12 to the cart", async () => {
        const chosenProduct = page.getByText('iPhone 12', { exact: true });
        await expect(chosenProduct).toBeVisible();
        await page.locator('[id="1"]').getByText('Add to cart').click();
        await page.screenshot({ path: "screenshotsBS/02-Add_Product.png" });
    });
    
    await test.step("Step3:Click on the checkout button", async () => {

        await page.getByText('Checkout').click();
    });

    await test.step("Step4: Enter Shipping details and submit the order", async () => {
        await page.getByRole('textbox', { name: 'First Name' }).fill('John');
        await page.getByRole('textbox', { name: 'Last Name' }).fill('Doe');
        await page.getByRole('textbox', { name: 'Address' }).fill('Newyork Street 123');
        await page.getByRole('textbox', { name: 'State/Province' }).fill('Newyork');
        await page.getByRole('textbox', { name: 'Postal Code' }).fill('12345');
        await page.getByRole('button', { name: 'Submit' }).click();
        
    });

    await test.step("Step5: Verify the order is placed successfully", async () => {
        await expect(page.getByText('Your Order has been successfully placed.', { exact: true })).toBeVisible();
        //const orderSummaryProduct = page.getByRole('heading', { name: 'iPhone' });
          await page.screenshot({ path: "screenshotsBS/03-Order_Successful.png" });

    }); 


});
