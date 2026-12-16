// usage: node shoot.mjs <baseUrl> <outDir> <prefix> [paths...]
import { chromium } from 'playwright';

const [, , base, outDir, prefix, ...paths] = process.argv;
const pages = paths.length ? paths : ['/', '/about', '/work', '/contact'];
const sizes = [
  { name: '1440', width: 1440, height: 900 },
  { name: '390', width: 390, height: 844 },
];

const browser = await chromium.launch({ channel: 'chrome' });
for (const size of sizes) {
  const ctx = await browser.newContext({
    viewport: { width: size.width, height: size.height },
    deviceScaleFactor: size.width < 600 ? 2 : 1,
  });
  const page = await ctx.newPage();
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    // let typing / route transitions finish, then scroll to trigger lazy content
    await page.waitForTimeout(3500);
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(800);
    const slug = p === '/' ? 'home' : p.replace(/^\//, '').replace(/\//g, '-');
    const file = `${outDir}/${prefix}-${slug}-${size.name}.png`;
    await page.screenshot({ path: file, fullPage: true });
    console.log(file);
  }
  await ctx.close();
}
await browser.close();
