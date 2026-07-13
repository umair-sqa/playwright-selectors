import { test, expect } from "@playwright/test";
import { ClientSideDelayPage } from "../pages/ClientSideDelayPage";

test.describe("ClientSideDelayPage", () => {
  let clientDelay: ClientSideDelayPage;

  test.beforeEach(async ({ page }) => {
    clientDelay = new ClientSideDelayPage(page);
    await clientDelay.goto();
  });

  test("trigger button resolves via CSS id", async () => {
    await expect(clientDelay.triggerButton).toBeVisible();
  });

  test("trigger button resolves via [onclick] attribute selector", async () => {
    await expect(clientDelay.triggerButtonByOnclick).toBeVisible();
  });

  test("trigger button resolves via XPath [@id]", async () => {
    await expect(clientDelay.triggerButtonByXpath).toBeVisible();
  });

  test("content area is empty before the button is clicked", async () => {
    await expect(clientDelay.contentArea).toBeEmpty();
  });

  test("clicking the button eventually generates a label via client-side JS delay", async () => {
    test.setTimeout(30_000);
    await clientDelay.triggerButton.click();
    await expect(clientDelay.generatedLabel).toBeVisible({ timeout: 20_000 });
    await expect(clientDelay.generatedLabel).toHaveText(
      "Data calculated on the client side."
    );
  });
});
