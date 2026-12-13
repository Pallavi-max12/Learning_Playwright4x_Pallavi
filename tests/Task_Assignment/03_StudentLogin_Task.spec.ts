import { test, expect, Locator } from '@playwright/test';
test('Verify TTA Student Login Page', async ({ page }) => {
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");
    const emailInput: Locator = page.locator('input[id="email"]');
    await emailInput.fill("student123@gmail.com");

    const passwordInput: Locator = page.locator('input[placeholder="Enter your password"]');
    await passwordInput.fill("student123");

    const loginButton: Locator = page.locator('button[data-testid="login-button"]');
    await loginButton.click();

    await page.waitForTimeout(3000);
})
