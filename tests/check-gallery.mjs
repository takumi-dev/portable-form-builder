import assert from "node:assert/strict";

export async function checkGallery(page) {
  await page.evaluate(() => document.fonts.ready);
  const total = Number(
    (await page.locator("#result-count").textContent()).split("/")[0],
  );
  let count = 0;
  do {
    const tiles = await page.locator(".thumb").evaluateAll((items) =>
      items.map((item, i) => {
        const tile = item.getBoundingClientRect();
        const card = item.querySelector(".pf-card").getBoundingClientRect();
        return {
          i,
          width: card.width,
          left: card.left - tile.left,
          right: tile.right - card.right,
        };
      }),
    );
    count += tiles.length;
    for (const { i, width, left, right } of tiles) {
      assert.ok(width > 0 && Math.min(left, right) >= -1, "Clipped tile " + i);
      assert.ok(Math.abs(left - right) <= 2, "Off-center tile " + i);
    }
    if (await page.locator("#next-page").isDisabled()) break;
    await page.locator("#next-page").click();
  } while (count < total);
  assert.equal(count, total);
  while (await page.locator("#previous-page").isEnabled())
    await page.locator("#previous-page").click();
}
