const path = require("node:path");
const { chromium } = require("C:/Users/kgnen/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");

const appPath = path.resolve(__dirname, "index.html");
const url = `file:///${appPath.replaceAll("\\", "/")}`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 950 } });
  await page.goto(url);
  await page.screenshot({ path: path.resolve(__dirname, "desktop-preview.png"), fullPage: true });

  await page.click('[data-view="fields"]');
  await page.fill("#careerSearch", "design");
  const fieldCount = await page.locator(".field-card").count();

  await page.click('[data-view="guidance"]');
  await page.fill("#chatInput", "मला computer आवडतो पण coding कठीण वाटते");
  await page.click('.chat-input button');
  await page.waitForTimeout(500);
  const botMessages = await page.locator(".message.bot").count();

  const mobile = await browser.newPage({ viewport: { width: 390, height: 850 } });
  await mobile.goto(url);
  await mobile.screenshot({ path: path.resolve(__dirname, "mobile-preview.png"), fullPage: true });
  await browser.close();

  console.log(JSON.stringify({ ok: true, url, fieldCount, botMessages }, null, 2));
})();
