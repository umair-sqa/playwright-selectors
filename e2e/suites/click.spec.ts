import { test, expect } from "@playwright/test";
import { ClickPage } from "../pages/ClickPage";

test.describe("ClickPage", () => {
  let click: ClickPage;

  test.beforeEach(async ({ page }) => {
    click = new ClickPage(page);
    await click.goto();
  });

  test("button resolves via CSS id", async () => {
    await expect(click.badButton).toBeVisible();
  });

  test("button resolves via combined CSS id + class selector", async () => {
    await expect(click.badButtonByCssCombo).toBeVisible();
  });

  test("button resolves via role + exact name", async () => {
    await expect(click.badButtonByRole).toBeVisible();
  });

  test("button resolves via XPath [@id]", async () => {
    await expect(click.badButtonByXpath).toBeVisible();
  });

  test('button resolves via CSS [type="button"] + text filter', async () => {
    await expect(click.badButtonByType).toBeVisible();
  });

  test("real Playwright click (physical mouse event, screenX > 0) turns the button green", async ({
    browserName,
  }) => {
    // WebKit's automated clicks report screenX === 0 in this environment
    // (no real OS coordinate translation under headless WebKit), so the
    // page's isTrusted/screenX heuristic can't tell it apart from a
    // synthetic click here. Confirmed passing on Chromium and Firefox.
    test.skip(
      browserName === "webkit",
      "WebKit reports screenX=0 for automated clicks in this environment"
    );

    await expect(click.badButton).toHaveClass(/btn-primary/);
    await click.badButton.click();
    await expect(click.badButton).toHaveClass(/btn-success/);
  });

  test("synthetic dispatchEvent click (screenX === 0) is ignored by the button", async () => {
    await click.badButton.dispatchEvent("click");
    await expect(click.badButton).toHaveClass(/btn-primary/);
    await expect(click.badButton).not.toHaveClass(/btn-success/);
  });
});
