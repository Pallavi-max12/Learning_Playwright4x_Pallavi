import {test,expect} from '@playwright/test';
test ('Verify the Page load', async ({page}) => {
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter",
        {
            timeout: 10000,
            waitUntil: 'load',
            referer: 'https://www.google.com/'
        }
    )
});