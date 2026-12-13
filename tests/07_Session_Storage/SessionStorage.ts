import { chromium } from 'playwright';
import dotenv from 'dotenv';
dotenv.config();

function requireEnv(name: string): string{

        const value = process.env[name];
        return value!;
}

const username = requireEnv('VWO_USER');
const password = requireEnv('VWO_PASS');

async function saveSession(){
    const browser = await chromium.launch( { headless: false } );
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://app.wingify.com/#/login");

    await page.fill("#login-username", username);
    await page.fill("#login-password", password);

    await page.click("#js-login-btn");

    await page.waitForURL(/#\/(dashboard|home)/, { timeout: 15000 });

    await context.storageState( {path: './user-session.json'} );
    console.log("Session saved to user-session.json ✅");

    await browser.close();
    
}
saveSession();
