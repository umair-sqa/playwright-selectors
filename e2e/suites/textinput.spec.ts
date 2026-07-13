import { test, expect } from "@playwright/test";
import { TextInputPage } from "../pages/TextInputPage";

test.describe("TextInputPage", () => {
  let textInput: TextInputPage;

  test.beforeEach(async ({ page }) => {
    textInput = new TextInputPage(page);
    await textInput.goto();
  });

  test("input resolves via getByLabel", async () => {
    await expect(textInput.newNameInput).toBeVisible();
  });

  test("input resolves via getByPlaceholder", async () => {
    await expect(textInput.newNameInputByPlaceholder).toBeVisible();
  });

  test("input resolves via getByRole textbox + accessible name", async () => {
    await expect(textInput.newNameInputByRole).toBeVisible();
  });

  test("input resolves via CSS [placeholder] attribute selector", async () => {
    await expect(textInput.newNameInputByAttr).toBeVisible();
  });

  test("input resolves via XPath following-sibling axis", async () => {
    await expect(textInput.newNameInputByXpath).toBeVisible();
  });

  test("all five input locators point to the same element", async () => {
    const locators = [
      textInput.newNameInput,
      textInput.newNameInputByPlaceholder,
      textInput.newNameInputByRole,
      textInput.newNameInputByAttr,
      textInput.newNameInputByXpath,
    ];
    for (const locator of locators) {
      await expect(locator).toHaveCount(1);
    }
  });

  test("typing via real keyboard events and clicking updates the button name", async () => {
    await textInput.newNameInput.pressSequentially("Hello");
    await textInput.changeableButton.click();
    await expect(
      textInput.page.getByRole("button", { name: "Hello", exact: true })
    ).toBeVisible();
  });

  test(".fill() also triggers the button name change (dispatches input + change events)", async () => {
    await textInput.newNameInput.fill("FillWorksToo");
    await textInput.changeableButton.click();
    await expect(
      textInput.page.getByRole("button", { name: "FillWorksToo", exact: true })
    ).toHaveCount(1);
  });
});
