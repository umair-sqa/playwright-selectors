import { test, expect } from "@playwright/test";
import { VerifyTextPage } from "../pages/VerifyTextPage";

test.describe("VerifyTextPage", () => {
  let verifyText: VerifyTextPage;

  test.beforeEach(async ({ page }) => {
    verifyText = new VerifyTextPage(page);
    await verifyText.goto();
  });

  test("welcome span resolves via getByText with exact: false", async () => {
    await expect(verifyText.welcomeSpan).toBeVisible();
  });

  test("welcome span resolves via regex getByText", async () => {
    await expect(verifyText.welcomeSpanByRegex).toBeVisible();
  });

  test("anti-pattern: naive XPath [.=] fails against whitespace-padded text", async () => {
    await expect(verifyText.welcomeSpanXpathWrong).toHaveCount(0);
  });

  test("safe XPath normalize-space(.) correctly matches padded text", async () => {
    await expect(verifyText.welcomeSpanXpathSafe).toHaveCount(1);
  });

  test("nested UserName span resolves via CSS descendant", async () => {
    await expect(verifyText.userNameSpan).toBeVisible();
    await expect(verifyText.userNameSpan).toHaveText("UserName");
  });

  test("blue container resolves via CSS class", async () => {
    await expect(verifyText.blueContainer).toBeVisible();
  });

  test("raw DOM text contains leading/trailing whitespace padding", async () => {
    const rawText = await verifyText.blueContainer
      .locator("span")
      .first()
      .textContent();
    expect(rawText).not.toEqual(rawText?.trim());
  });
});
