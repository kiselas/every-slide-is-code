// Renders social.html into social.png and the plugin icon. Usage: node .github/social/render.mjs   (needs npm install and Chrome)
import { chromium } from 'playwright-core';
import { fileURLToPath } from 'node:url';
const at = p => fileURLToPath(new URL(p, import.meta.url));
const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
const page = await b.newPage({ viewport: { width: 1280, height: 1700 } });
await page.goto(new URL('social.html', import.meta.url).href, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
await page.locator('#social').screenshot({ path: at('social.png') });
await page.locator('#icon').screenshot({ path: at('../../.claude-plugin/icon.png') });
await b.close();
