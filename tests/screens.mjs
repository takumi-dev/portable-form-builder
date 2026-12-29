import { checkGallery } from "./check-gallery.mjs";
// Render the local build in a fresh, offline context. No uploaded forms or external requests.
import { chromium } from "playwright";
import { readFileSync, existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
const options = { chromiumSandbox: true };
if (!existsSync(chromium.executablePath()) && process.platform === "darwin")
  options.channel = "chrome";
const output = resolve(".tmp/screens");
mkdirSync(output, { recursive: true });
const browser = await chromium.launch(options);
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 960 },
    offline: true,
    serviceWorkers: "block",
  });
  const pages = new Map([
    ["/editor", "dist/index.html"],
    ["/collection", "dist/collection.html"],
    ["/setup", "dist/setup-preview.html"],
    ["/install.html", "dist/install.html"],
    ["/mail-guide.html", "dist/mail-guide.html"],
  ]);
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    const local = pages.get(url.pathname);
    return url.origin === "https://demo.invalid" && local
      ? route.fulfill({
          contentType: "text/html; charset=utf-8",
          body: readFileSync(local),
        })
      : route.abort();
  });
  page.setDefaultTimeout(5000);
  const snap = async (name) => {
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: output + "/" + name + ".png",
      animations: "disabled",
      fullPage: true,
    });
    console.log(name + ".png");
  };
  await page.goto("https://demo.invalid/collection");
  for (const [name, index] of [
    ["salon", 1],
    ["ryokan", 2],
    ["cakes", 3],
    ["tickets", 4],
  ]) {
    await page.locator("#featured button:nth-child(" + index + ")").click();
    await page.locator("#example .pf-cover").waitFor();
    await snap("collection-" + name);
    await page.locator("#phone").click();
    await snap("phone-" + name);
    await page.locator("#phone").click();
  }
  await page.goto("https://demo.invalid/editor");
  await page.locator("#mount .pf-card").waitFor();
  await snap("editor");
  await page.locator("#ui-language").selectOption("ja");
  await snap("editor-ja");
  await page.locator("[data-act=preview]").click();
  await page.setViewportSize({ width: 390, height: 920 });
  await snap("mobile");
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.locator("[data-act=preview]").click();
  await page.locator("#project").click();
  await page.locator("dialog [data-act=templates]").click();
  await snap("templates");
  await checkGallery(page);
  await page.locator("#industry").selectOption("beauty");
  await snap("beauty");
  await page.locator("#add-template").click();
  await snap("add-template");
  await page.locator("#cancel-add").click();
  await page.locator('[data-sample="20"]').click();
  await page.locator("#theme-only").click();
  await page.locator("#phone-view").click();
  await snap("apply-design");
  await page.locator("#return-list").click();
  await page.locator("#industry").selectOption("");
  await page.setViewportSize({ width: 390, height: 920 });
  await checkGallery(page);
  await page.locator("#find-template").fill("来院予約");
  await snap("bookings-mobile");
  await page.locator('[data-sample="7"]').click();
  await snap("preview-mobile");
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.locator("dialog [data-act=close]:visible").click();
  await page.locator("#mount .pf-btn").click();
  await snap("button-style");
  await page.locator("[data-act=export]").click();
  await snap("export");
  await page.setViewportSize({ width: 390, height: 920 });
  await snap("export-mobile");
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto("https://demo.invalid/install.html");
  await snap("install");
  await page.goto("https://demo.invalid/mail-guide.html");
  await page.locator("#trouble summary").nth(2).click();
  await snap("mail-help");
  if (existsSync("dist/setup-preview.html")) {
    await page.goto("https://demo.invalid/setup");
    await page.locator("[value=smtp]").check();
    await snap("setup");
  }
  console.log(output);
} finally {
  await browser.close();
}
