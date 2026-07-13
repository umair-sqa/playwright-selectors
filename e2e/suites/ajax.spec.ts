import { test, expect } from "@playwright/test";
import { AjaxDataPage } from "../pages/AjaxDataPage";

test.describe("AjaxDataPage", () => {
  let ajax: AjaxDataPage;

  test.beforeEach(async ({ page }) => {
    ajax = new AjaxDataPage(page);
    await ajax.goto();
  });

  test("button resolves via CSS id", async () => {
    await expect(ajax.ajaxButton).toBeVisible();
  });

  test("button resolves via role + exact name", async () => {
    await expect(ajax.ajaxButtonByRole).toBeVisible();
  });

  test("content area is empty before the button is clicked", async () => {
    await expect(ajax.contentArea).toBeEmpty();
  });

  test("clicking the button eventually loads a label inside #content", async () => {
    test.setTimeout(30_000);
    await ajax.ajaxButton.click();
    await expect(ajax.loadedLabel).toBeVisible({ timeout: 20_000 });
    await expect(ajax.loadedLabel).toHaveText(
      "Data loaded with AJAX get request."
    );
  });
});
