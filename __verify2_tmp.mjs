import { chromium } from "playwright";

const BASE = "http://localhost:4312";
let failures = 0;

function attachLogging(page, label, errors) {
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`[${label}] console.error: ${msg.text()}`);
  });
  page.on("pageerror", (err) => errors.push(`[${label}] pageerror: ${err.message}`));
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 350) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
  });
}

async function checkDesktop(browser) {
  const label = "desktop";
  const errors = [];
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  attachLogging(page, label, errors);
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);

  await scrollThrough(page);
  await page.waitForTimeout(500);

  // Exercise hover interactions
  await page.hover("#experience .group");
  await page.waitForTimeout(200);
  await page.hover("#gallery button.group");
  await page.waitForTimeout(200);

  // Open + close the lightbox to exercise AnimatePresence
  const firstThumb = page.locator("#gallery button.group").first();
  await firstThumb.click();
  await page.waitForTimeout(400);
  const closeBtn = page.getByLabel("Close photo viewer");
  await closeBtn.click();
  await page.waitForTimeout(400);

  // Switch menu tabs
  const tabs = page.locator("#menu button[role='tab']");
  const tabCount = await tabs.count();
  for (let i = 0; i < tabCount; i++) {
    await tabs.nth(i).click();
    await page.waitForTimeout(200);
  }

  await page.screenshot({ path: process.argv[2] + "/full-desktop.png", fullPage: true });

  if (errors.length) {
    console.log(`[${label}] CONSOLE ERRORS:`);
    errors.forEach((e) => console.log(" " + e));
    failures += errors.length;
  } else {
    console.log(`[${label}] no console errors`);
  }
  await context.close();
}

async function checkMobile(browser) {
  const label = "mobile";
  const errors = [];
  const context = await browser.newContext({
    viewport: { width: 375, height: 812 },
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  });
  const page = await context.newPage();
  attachLogging(page, label, errors);
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  await scrollThrough(page);
  await page.waitForTimeout(500);
  await page.screenshot({ path: process.argv[2] + "/full-mobile.png", fullPage: true });

  if (errors.length) {
    console.log(`[${label}] CONSOLE ERRORS:`);
    errors.forEach((e) => console.log(" " + e));
    failures += errors.length;
  } else {
    console.log(`[${label}] no console errors`);
  }
  await context.close();
}

async function checkReducedMotion(browser) {
  const label = "reduced-motion";
  const errors = [];
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  attachLogging(page, label, errors);
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  await scrollThrough(page);
  await page.waitForTimeout(500);

  const firstThumb = page.locator("#gallery button.group").first();
  await firstThumb.click();
  await page.waitForTimeout(300);
  const closeBtn = page.getByLabel("Close photo viewer");
  await closeBtn.click();
  await page.waitForTimeout(300);

  if (errors.length) {
    console.log(`[${label}] CONSOLE ERRORS:`);
    errors.forEach((e) => console.log(" " + e));
    failures += errors.length;
  } else {
    console.log(`[${label}] no console errors`);
  }
  await context.close();
}

const browser = await chromium.launch();
try {
  await checkDesktop(browser);
  await checkMobile(browser);
  await checkReducedMotion(browser);
} finally {
  await browser.close();
}

console.log("\n=== SUMMARY ===");
if (failures > 0) {
  console.log(`${failures} failure(s) found.`);
  process.exit(1);
} else {
  console.log("All checks passed.");
  process.exit(0);
}
