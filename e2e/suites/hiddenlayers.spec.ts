import { test, expect } from "@playwright/test";
import { HiddenLayersPage } from "../pages/HiddenLayersPage";

test.describe("HiddenLayersPage", () => {
  let hiddenLayers: HiddenLayersPage;

  test.beforeEach(async ({ page }) => {
    hiddenLayers = new HiddenLayersPage(page);
    await hiddenLayers.goto();
  });

  test("green button resolves via stable CSS id", async () => {
    await expect(hiddenLayers.greenButton).toBeVisible();
  });

  test("green button resolves via role + exact name", async () => {
    await expect(hiddenLayers.greenButtonByRole).toBeVisible();
  });

  test("green button resolves via XPath [@id]", async () => {
    await expect(hiddenLayers.greenButtonByXpathId).toBeVisible();
  });

  test("SPA container resolves via CSS id", async () => {
    // #spa has height:0 (its .spa-view children are position:relative and
    // stack on top of each other), so Playwright reports it as not visible
    // even though it correctly resolves to the element.
    await expect(hiddenLayers.spaContainer).toHaveCount(1);
  });

  test("clicking the green button stacks a new view on top (z-index)", async () => {
    const initialZ = await hiddenLayers.topView.evaluate(
      (el) => window.getComputedStyle(el).zIndex
    );
    await hiddenLayers.greenButton.click();
    const newZ = await hiddenLayers.topView.evaluate(
      (el) => window.getComputedStyle(el).zIndex
    );
    expect(Number(newZ)).toBeGreaterThan(Number(initialZ));
  });

  test("CSS :not() excludes the green button from visibleButtons", async () => {
    const count = await hiddenLayers.visibleButtons.count();
    for (let i = 0; i < count; i++) {
      const id = await hiddenLayers.visibleButtons.nth(i).getAttribute("id");
      expect(id).not.toEqual("greenButton");
    }
  });

  test("after clicking, the green button is occluded by the new top view and can no longer be clicked", async () => {
    await hiddenLayers.greenButton.click();
    // The green button is still visible/attached (z-order occlusion, not
    // display/visibility hidden), so toBeHidden() would never pass. The real
    // effect of the overlay is that pointer events no longer reach it.
    await expect(hiddenLayers.greenButton).toBeVisible();
    await expect(
      hiddenLayers.greenButton.click({ timeout: 2000 })
    ).rejects.toThrow();
  });
});
