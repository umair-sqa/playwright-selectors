import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";

test.describe("HomePage", () => {
  let home: HomePage;

  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    await home.goto();
  });

  test("hero heading is visible via role + level", async () => {
    await expect(home.heroHeading).toBeVisible();
    // DOM text is "UI Test Automation<br>Playground" — no literal space at the
    // line break, so match with optional whitespace rather than an exact string.
    await expect(home.heroHeading).toHaveText(
      /UI Test Automation\s*Playground/
    );
  });

  test("quote block is visible via CSS tag selector", async () => {
    await expect(home.quoteBlock).toBeVisible();
  });

  test("purpose banner is visible via ARIA role=alert", async () => {
    await expect(home.purposeBanner).toBeVisible();
  });

  test("all card headings resolve to more than one element (CSS descendant)", async () => {
    const count = await home.allCardHeadings.count();
    expect(count).toBeGreaterThan(1);
  });

  test("Dynamic ID card link navigates to /dynamicid", async () => {
    await expect(home.dynamicIdLink).toBeVisible();
    await home.dynamicIdLink.click();
    await expect(home.page).toHaveURL(/\/dynamicid$/);
  });

  test("Sample App card link is visible", async () => {
    await expect(home.sampleAppLink).toBeVisible();
  });

  test("Shadow DOM card link is visible", async () => {
    await expect(home.shadowDomLink).toBeVisible();
  });

  test("CSS Selectors card link is visible", async () => {
    await expect(home.cssSelectorsLink).toBeVisible();
  });

  test('.last() resolves the final "Select" link on the page', async () => {
    await expect(home.selectLink).toBeVisible();
    await expect(home.selectLink).toHaveText("Select");
  });

  test(".first() resolves the first h3 heading", async () => {
    await expect(home.firstCardHeading).toBeVisible();
  });

  test(".nth(2) resolves the third h3 heading, distinct from .first()", async () => {
    const firstText = await home.firstCardHeading.innerText();
    const thirdText = await home.thirdCardHeading.innerText();
    expect(thirdText).not.toEqual(firstText);
  });

  test("sample app card is found via filter({ hasText })", async () => {
    await expect(home.sampleAppCard).toHaveCount(1);
  });

  test("GitHub fork link is visible via partial name match", async () => {
    await expect(home.githubForkLink).toBeVisible();
  });

  test("nav brand link and Home link are present (BasePage)", async () => {
    await expect(home.brandLink).toBeVisible();
    await expect(home.homeLink).toBeVisible();
  });

  test("Resources nav link matches case-insensitive regex name", async () => {
    await expect(home.resourcesLink).toBeVisible();
  });

  test("nav list resolves via CSS descendant (nav ul)", async () => {
    await expect(home.navList).toBeVisible();
  });

  test("footer copyright text matches via substring getByText", async () => {
    await expect(home.footerCopyrightText).toBeVisible();
  });

  test("Apache license link resolves via XPath href match", async () => {
    await expect(home.apacheLicenseLink).toBeVisible();
  });

  test("navigateHome() clicks the Home nav link", async () => {
    await home.dynamicIdLink.click();
    await expect(home.page).toHaveURL(/\/dynamicid$/);
    await home.navigateHome();
    await expect(home.page).toHaveURL(/\/home$/);
  });
});
