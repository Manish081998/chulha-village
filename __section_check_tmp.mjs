import { chromium } from "playwright";

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.goto("http://localhost:4312", { waitUntil: "networkidle" });
await page.waitForTimeout(800);

for (const id of ["occasions", "visit", "reviews"]) {
  const el = page.locator(`#${id}`);
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await el.screenshot({ path: `${process.argv[2]}/section-${id}.png` });
}

await browser.close();
console.log("done");
