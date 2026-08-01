import { chromium } from "playwright";

const outDir = "C:/Users/jgupt29/AppData/Local/Temp/claude/C--Users-jgupt29-Projects-Free-L-Chulha-Village/c6b7dbd5-99e9-4d0d-b41f-aed970c27e7d/scratchpad";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const consoleErrors = [];
page.on("console", (msg) => { if (msg.type() === "error") consoleErrors.push(msg.text()); });
page.on("pageerror", (err) => consoleErrors.push(String(err)));

await page.goto("http://localhost:3000", { waitUntil: "load", timeout: 60000 });

for (let i = 0; i < 40; i++) { await page.mouse.wheel(0, 200); await page.waitForTimeout(30); }
await page.waitForTimeout(500);
for (let i = 0; i < 25; i++) { await page.mouse.wheel(0, 300); await page.waitForTimeout(30); }
await page.waitForTimeout(500);

const found = await page.locator("text=Chef's Picks").count();
console.log("Chef's Picks headings found:", found);
if (found > 0) {
  await page.locator("text=Chef's Picks").first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
}

const carousel = page.locator("div.group\\/carousel").first();
await carousel.waitFor({ state: "visible" });
await page.waitForTimeout(1500); // let lazy images load
await carousel.screenshot({ path: `${outDir}/carousel-with-images-1.png` });

const scrollContainer = carousel.locator("div.overflow-x-auto").first();
await scrollContainer.evaluate((el) => el.scrollBy({ left: 500, behavior: "instant" }));
await page.waitForTimeout(800);
await carousel.screenshot({ path: `${outDir}/carousel-with-images-2.png` });

console.log("Console errors:", consoleErrors);
await browser.close();
