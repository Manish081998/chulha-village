import { chromium } from "playwright";

const browser = await chromium.launch();

const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const dpage = await desktop.newPage();
await dpage.goto("http://localhost:4312", { waitUntil: "networkidle" });
await dpage.waitForTimeout(1200);
await dpage.screenshot({ path: process.argv[2] + "/hero-fix-desktop.png", clip: { x: 0, y: 0, width: 1440, height: 900 } });
await desktop.close();

const mobile = await browser.newContext({ viewport: { width: 375, height: 812 }, userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" });
const mpage = await mobile.newPage();
await mpage.goto("http://localhost:4312", { waitUntil: "networkidle" });
await mpage.waitForTimeout(1200);
await mpage.screenshot({ path: process.argv[2] + "/hero-fix-mobile.png", clip: { x: 0, y: 0, width: 375, height: 812 } });
await mobile.close();

const tablet = await browser.newContext({ viewport: { width: 820, height: 1180 } });
const tpage = await tablet.newPage();
await tpage.goto("http://localhost:4312", { waitUntil: "networkidle" });
await tpage.waitForTimeout(1200);
await tpage.screenshot({ path: process.argv[2] + "/hero-fix-tablet.png", clip: { x: 0, y: 0, width: 820, height: 700 } });
await tablet.close();

await browser.close();
console.log("done");
