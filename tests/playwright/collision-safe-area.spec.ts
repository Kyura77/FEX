import { test, expect } from "@playwright/test";

test("assets decorativos não cobrem hero text", async ({ page }) => {
  await page.goto("http://localhost:3000");
  const hero = await page.locator("[data-testid='hero-copy']").boundingBox();
  const shapes = await page.locator("[data-decorative-shape='true']").evaluateAll(nodes => nodes.map((n: any) => n.getBoundingClientRect().toJSON()));
  expect(hero).toBeTruthy();
  for (const s of shapes) {
    const overlap = !(s.right < hero!.x || s.left > hero!.x + hero!.width || s.bottom < hero!.y || s.top > hero!.y + hero!.height);
    expect(overlap).toBe(false);
  }
});
