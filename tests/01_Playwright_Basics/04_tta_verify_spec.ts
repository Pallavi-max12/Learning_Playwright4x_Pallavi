import {test, expect} from '@playwright/test';

test ('Verify the TheTestingAcademy work', async({ page }) => {
    await page.goto("https://sdet.live");
    console.log(await page.title());
    await expect(page).toHaveTitle(/SDET/i);
}); 
