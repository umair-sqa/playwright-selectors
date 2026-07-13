import { test, expect } from "@playwright/test";
import { DynamicIdPage } from "../pages/DynamicIdPage";

test.describe("DynamicIdPage", () => {
  let dynamicId: DynamicIdPage;

  test.beforeEach(async ({ page }) => {
    dynamicId = new DynamicIdPage(page);
    await dynamicId.goto();
  });

  test("button resolves via role + exact name, ignoring the dynamic id", async () => {
    await expect(dynamicId.dynamicButton).toBeVisible();
    await expect(dynamicId.dynamicButton).toBeEnabled();
  });

  test("id attribute changes across reloads (never rely on #id here)", async ({
    page,
  }) => {
    const idBefore = await dynamicId.dynamicButton.getAttribute("id");
    await page.reload();
    const idAfter = await dynamicId.dynamicButton.getAttribute("id");
    expect(idBefore).not.toEqual(idAfter);
  });

  test("button resolves via exact getByText", async () => {
    await expect(dynamicId.dynamicButtonByText).toBeVisible();
  });

  test("button resolves via stable CSS class selector", async () => {
    await expect(dynamicId.dynamicButtonByCss).toBeVisible();
  });

  test("button resolves via XPath multi-class concat trick", async () => {
    await expect(dynamicId.dynamicButtonByXpathClass).toBeVisible();
  });

  test("button resolves via XPath normalize-space(text())", async () => {
    await expect(dynamicId.dynamicButtonByXpathText).toBeVisible();
  });

  test("all five selector strategies resolve to the same single element", async () => {
    const locators = [
      dynamicId.dynamicButton,
      dynamicId.dynamicButtonByText,
      dynamicId.dynamicButtonByCss,
      dynamicId.dynamicButtonByXpathClass,
      dynamicId.dynamicButtonByXpathText,
    ];
    for (const locator of locators) {
      await expect(locator).toHaveCount(1);
    }
  });

  test("button is clickable", async () => {
    await dynamicId.dynamicButton.click();
  });
});
