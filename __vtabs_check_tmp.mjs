import { chromium } from "playwright";

const browser = await chromium.launch({ args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1400, height: 1400 } });
const errors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});
page.on("pageerror", (err) => errors.push(String(err)));

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.getByText("A thali as wide as the gaon.").waitFor();
await page.locator("#menu").scrollIntoViewIfNeeded();
await page.mouse.wheel(0, 500);
await page.waitForTimeout(800);
await page.screenshot({ path: "menu-dishlist-north-indian.png", fullPage: false });

await page.getByRole("button", { name: /Maharashtrian/ }).click();
await page.waitForTimeout(600);
await page.screenshot({ path: "menu-dishlist-maharashtrian.png", fullPage: false });

console.log("CONSOLE_ERRORS:", JSON.stringify(errors));
await browser.close();
