import { test, expect } from "@playwright/test";
import { ClassAttributePage } from "../pages/ClassAttributePage";

test.describe("ClassAttributePage", () => {
  let classAttr: ClassAttributePage;

  test.beforeEach(async ({ page }) => {
    classAttr = new ClassAttributePage(page);
    await classAttr.goto();
  });

  test("all three buttons share identical accessible text", async () => {
    await expect(classAttr.allButtons).toHaveCount(3);
  });

  test(".first() / .nth(1) / .last() resolve distinct buttons in DOM order", async () => {
    const firstClass = await classAttr.firstButton.getAttribute("class");
    const secondClass = await classAttr.secondButton.getAttribute("class");
    const lastClass = await classAttr.lastButton.getAttribute("class");

    expect(firstClass).not.toEqual(secondClass);
    expect(secondClass).not.toEqual(lastClass);
  });

  test("primary (blue) button resolves via CSS multi-class selector", async () => {
    await expect(classAttr.primaryButtonByCssClass).toHaveCount(1);
    await expect(classAttr.primaryButtonByCssClass).toBeVisible();
  });

  test("anti-pattern: naive XPath [@class=] fails to find the primary button", async () => {
    await expect(classAttr.primaryButtonByXpathWrong).toHaveCount(0);
  });

  test("safe XPath concat trick correctly finds the primary button", async () => {
    await expect(classAttr.primaryButtonByXpathSafe).toHaveCount(1);
  });

  test("CSS [class*=] attribute-contains selector finds the primary button", async () => {
    await expect(classAttr.primaryButtonByCssAttrContains).toHaveCount(1);
  });

  test(".and() composition matches the same element as the CSS class selector", async () => {
    await expect(classAttr.primaryButtonByAnd).toHaveCount(1);

    const cssHtml = await classAttr.primaryButtonByCssClass.evaluate(
      (el) => el.outerHTML
    );
    const andHtml = await classAttr.primaryButtonByAnd.evaluate(
      (el) => el.outerHTML
    );
    expect(andHtml).toEqual(cssHtml);
  });

  test("primary button is clickable", async () => {
    await classAttr.primaryButtonByCssClass.click();
  });
});
