import { test, expect } from "@playwright/test";

test("fluxo principal não quebra", async ({ page }) => {
  await page.goto("http://localhost:3000");
  await expect(page.getByRole("button", { name: /orçamento|start|começar/i })).toBeVisible();
});
