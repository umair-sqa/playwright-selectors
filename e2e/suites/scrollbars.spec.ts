import { test, expect } from "@playwright/test";
import { ScrollbarsPage } from "../pages/ScrollbarsPage";

test.describe("ScrollbarsPage", () => {
  let scrollbars: ScrollbarsPage;

  test.beforeEach(async ({ page }) => {
    scrollbars = new ScrollbarsPage(page);
    await scrollbars.goto();
  });

  test("hidden button resolves via CSS id, even though scrolled out of view", async () => {
    await expect(scrollbars.hidingButton).toHaveCount(1);
  });

  test("hidden button resolves via role selector", async () => {
    await expect(scrollbars.hidingButtonByRole).toHaveCount(1);
  });

  test("hidden button resolves via XPath [@id]", async () => {
    await expect(scrollbars.hidingButtonByXpath).toHaveCount(1);
  });

  test("scroll container resolves via CSS [style*=] fragment match", async () => {
    await expect(scrollbars.scrollContainer).toHaveCount(1);
  });

  test("button resolves when chained from the scroll container", async () => {
    await expect(scrollbars.hidingButtonChained).toHaveCount(1);
  });

  test("button is clickable after Playwright auto-scrolls it into view", async () => {
    await scrollbars.hidingButton.click();
  });
});
