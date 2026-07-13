import { test, expect } from "@playwright/test";
import { LoadDelayPage } from "../pages/LoadDelayPage";

test.describe("LoadDelayPage", () => {
  let loadDelay: LoadDelayPage;

  test.beforeEach(async ({ page }) => {
    loadDelay = new LoadDelayPage(page);
  });

  test("page navigation resolves only after the load delay completes", async () => {
    test.setTimeout(20_000);
    await loadDelay.goto();
    await expect(loadDelay.delayedButton).toBeVisible({ timeout: 10_000 });
  });

  test("button resolves via role selector", async () => {
    await loadDelay.goto();
    await expect(loadDelay.delayedButton).toBeVisible();
  });

  test("button resolves via CSS class selector", async () => {
    await loadDelay.goto();
    await expect(loadDelay.delayedButtonByCss).toBeVisible();
  });

  test("button resolves via XPath exact text()", async () => {
    await loadDelay.goto();
    await expect(loadDelay.delayedButtonByXpath).toBeVisible();
  });

  test("button is clickable once loaded", async () => {
    await loadDelay.goto();
    await loadDelay.delayedButton.click();
  });
});
