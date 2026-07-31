import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on("console", (msg) => console.log(`[console.${msg.type()}]`, msg.text()));
page.on("pageerror", (e) => console.log("[pageerror]", e.message));
await page.goto("http://localhost:4312", { waitUntil: "networkidle" });
await page.locator("#visit").scrollIntoViewIfNeeded();
await page.waitForTimeout(1000);

const info = await page.evaluate(() => {
  const canvases = Array.from(document.querySelectorAll("#visit canvas"));
  return canvases.map((c) => {
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    return {
      width: c.width,
      height: c.height,
      clientWidth: c.clientWidth,
      clientHeight: c.clientHeight,
      hasGl: !!gl,
      contextAttrs: gl ? gl.getContextAttributes() : null,
    };
  });
});
console.log("canvas info:", JSON.stringify(info, null, 2));

await browser.close();
