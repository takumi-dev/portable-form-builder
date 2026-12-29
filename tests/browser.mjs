import { checkGallery } from "./check-gallery.mjs";
// Optional offline compatibility run with a known cached browser revision, not a release pass.
const compatCache = process.argv.includes("--compat-cache");
const { chromium, webkit, firefox } = compatCache
  ? await import("../.tmp/playwright-compat/node_modules/playwright/index.mjs")
  : await import("playwright");
import assert from "node:assert/strict";
import { readFileSync, mkdirSync } from "node:fs";
import { extname, basename } from "node:path";
mkdirSync(".tmp/screens", { recursive: true });
async function layout(card) {
  return card.evaluate(async (el) => {
    await document.fonts.ready;
    const rect = el.getBoundingClientRect();
    return [el, ...el.querySelectorAll(".pf-cover,.pf-item,.pf-btn")].map(
      (item) => {
        const r = item.getBoundingClientRect();
        return [r.left - rect.left, r.top - rect.top, r.width, r.height];
      },
    );
  });
}
// Explicitly select a local smoke run; the normal command still requires all three engines.
const args = process.argv.slice(2);
const chosen = args.includes("--engine") ? args[args.indexOf("--engine") + 1] : "";
const systemChrome = args.includes("--system-chrome");
const engines = [chromium, firefox, webkit].filter(e => !chosen || e.name() === chosen);
assert.ok(engines.length && (!systemChrome || chosen === "chromium") && !(systemChrome && compatCache), "Use --engine chromium --system-chrome for installed Chrome");
for (const engine of engines) {
  const browser = await engine.launch(systemChrome ? { channel: "chrome", chromiumSandbox: true } : {});
  console.log(engine.name(), browser.version(), systemChrome ? "(installed Chrome)" : compatCache ? "(cached compatibility Playwright 1.55.1)" : "(pinned Playwright)");
  try {
    const page = await browser.newPage({ serviceWorkers: "block" });
    let posts = 0;
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.setDefaultTimeout(20000);
    await page.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (
        url.href === "https://example.org/submit" &&
        route.request().method() === "POST"
      ) {
        posts++;
        return route.fulfill({
          status: 200,
          headers: { "Access-Control-Allow-Origin": "https://test.invalid" },
          body: "{}",
        });
      }
      if (url.origin !== "https://test.invalid") return route.abort();
      const name = basename(url.pathname);
      if (
        ![
          "index.html",
          "form.js",
          "form.css",
          "hills.jpg",
          "cover.webp",
          "collection.html",
        ].includes(name)
      )
        return route.abort();
      return route.fulfill({
        body: readFileSync(
          (url.pathname.startsWith("/static/") ? ".tmp/api/" : "dist/") + name,
        ),
        contentType: {
          ".html": "text/html; charset=utf-8",
          ".js": "application/javascript",
          ".css": "text/css",
          ".jpg": "image/jpeg",
          ".webp": "image/webp",
        }[extname(name)],
      });
    });
    const click = (a) =>
      page
        .locator('[data-act="' + a + '"]:visible')
        .first()
        .click();
    for (const [label, width, height] of [
      ["desktop", 1440, 960],
      ["tablet", 820, 1100],
      ["mobile", 390, 844],
    ]) {
      const file = ".tmp/screens/" + (systemChrome ? "system-" : compatCache ? "compat-" : "") + engine.name() + "-" + label;
      await page.setViewportSize({ width, height });
      await page.goto("https://test.invalid/collection.html");
      for (let n = 0; n < 4; n++) {
        await page.locator("#featured button").nth(n).click();
        await page.locator("#example .pf-cover").waitFor();
        await page
          .locator("#example .pf-card")
          .screenshot({
            path: file + "-photo-" + n + ".png",
            animations: "disabled",
          });
        assert.ok(
          await page.locator("#example").evaluate((root) => {
            const cover = root.querySelector(".pf-cover"),
              card = root.querySelector(".pf-card");
            return (
              cover.clientWidth > 0 &&
              cover.clientHeight > 0 &&
              getComputedStyle(cover).backgroundImage.includes(
                "data:image/webp",
              ) &&
              card.scrollWidth <= card.clientWidth + 1 &&
              document.documentElement.scrollWidth <= innerWidth
            );
          }),
        );
      }
      await page.goto("https://test.invalid/index.html");
      await page.locator("#mount .pf-card").waitFor();
      assert.equal(await page.title(), "Portable Form · Form Builder");
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      const titleBeforeLocale = await page.locator("#mount .pf-title").textContent();
      const widthChecks = width === 390 ? [390, 320] : [width];
      for (const check of widthChecks) {
        await page.setViewportSize({ width: check, height });
        for (const locale of ["ja", "zh-Hans", "zh-Hant", "ko", "es", "fr", "de", "pt-BR", "en"]) {
          await page.locator("#ui-language").selectOption(locale);
          assert.equal(await page.locator("html").getAttribute("lang"), locale);
          assert.equal(await page.locator("#mount .pf-title").textContent(), titleBeforeLocale);
          assert.ok(await page.locator("#ui-language").isVisible());
          assert.ok(await page.locator("header").evaluate((h) => h.scrollWidth <= innerWidth + 1),
            locale + " header overflow at " + check);
          assert.ok(await page.locator("#ui-language").evaluate((el) => {
            const b = el.getBoundingClientRect();
            return b.left >= 0 && b.right <= innerWidth + 1;
          }), locale + " language selector clipped at " + check);
        }
      }
      await page.setViewportSize({ width, height });
      await page.screenshot({ path: file + ".png" });
      await click("menu");
      await page.locator("dialog [data-act=templates]").click();
      await checkGallery(page);
      await page.locator("#find-template").fill("Coastal inn");
      assert.equal(await page.locator(".template-card:visible").count(), 1);
      await page.locator(".template-card:visible").click();
      await page.locator("#theme-only").click();
      await page.locator("#phone-view").click();
      assert.equal(
        await page.locator("#sample-form .pf-title").textContent(),
        "Get in touch",
      );
      assert.ok(
        await page
          .locator("#sample-form")
          .evaluate((el) => el.clientWidth <= 375),
      );
      await page.keyboard.press("Escape");
      await page.locator("#find-template").waitFor();
      assert.equal(
        await page.locator("#find-template").inputValue(),
        "Coastal inn",
      );
      await page.locator("dialog [data-act=close]:visible").click();
      if (width > 880) {
        await page
          .locator('[data-act="add:tel"]')
          .dragTo(page.locator("#mount .pf-item").last());
        assert.equal(await page.locator("#mount .pf-item").count(), 5);
        await click("undo");
      } else {
        await click("left");
        await click("add:tel");
        await click("undo");
      }
      assert.equal(await page.locator("#mount .pf-item").count(), 4);
      await click("preview");
      const before = await layout(page.locator("#mount .pf-card"));
      await page
        .locator("#mount .pf-card")
        .screenshot({ path: file + "-before.png" });
      await page.getByPlaceholder("Enter your first name").fill("Sample");
      await page.getByPlaceholder("Enter your last name").fill("Example");
      await page
        .getByPlaceholder("Enter your email address")
        .fill("demo@example.org");
      await page.locator("#mount .pf-btn").click();
      await page.getByText(/Nothing was sent/).waitFor();
      await page.goto("https://test.invalid/static/index.html");
      await page.locator(".pf-card").screenshot({ path: file + "-after.png" });
      assert.equal(await page.locator(".pf-item").count(), 4);
      const after = await layout(page.locator(".pf-card"));
      assert.equal(after.length, before.length);
      before.forEach((rect, i) =>
        rect.forEach((value, j) => {
          assert.ok(
            Math.abs(value - after[i][j]) <= 2,
            label + " changed element " + i + " coordinate " + j,
          );
        }),
      );
      const start = posts;
      await page.locator(".pf-btn").click();
      await page.locator(".pf-feedback").waitFor();
      assert.ok(
        await page
          .locator("[aria-invalid=true]")
          .evaluate((el) => el === document.activeElement),
      );
      assert.equal(posts, start);
      await page.getByPlaceholder("Enter your first name").fill("Sample");
      await page.getByPlaceholder("Enter your last name").fill("Example");
      await page
        .getByPlaceholder("Enter your email address")
        .fill("demo@example.org");
      await page.locator(".pf-btn").click();
      await page
        .locator(".pf-panel")
        .getByText(/Thank you/)
        .waitFor();
      assert.equal(posts, start + 1);
    }
    assert.deepEqual(errors, []);
    console.log(engine.name(), "viewport checks passed");
  } finally {
    await browser.close();
  }
}
