import { type Page, type Locator } from '@playwright/test';

export const BASE_URL = 'http://uitestingplayground.com';

/**
 * BasePage — shared navigation elements present on every page.
 * Demonstrates:
 *   - getByRole with exact (strict mode)
 *   - CSS descendant / child combinator selectors
 *   - XPath with text() and normalize-space()
 *   - Chained locators
 */
export abstract class BasePage {
  protected readonly page: Page;
  readonly url: string;

  // ── Navbar ──────────────────────────────────────────────────────────────────

  /** Brand link – role selector (strict by default in Playwright) */
  readonly brandLink: Locator;

  /** "Home" nav link – role + exact name */
  readonly homeLink: Locator;

  /** "Resources" nav link – getByRole with regex name */
  readonly resourcesLink: Locator;

  /** Nav <ul> – CSS tag selector */
  readonly navList: Locator;

  /** Footer copyright text – getByText with exact: false (substring match) */
  readonly footerCopyrightText: Locator;

  /** Apache license link – XPath text() match */
  readonly apacheLicenseLink: Locator;

  constructor(page: Page, path: string) {
    this.page = page;
    this.url = `${BASE_URL}${path}`;

    // Role selector – Playwright guarantees strict (throws if >1 match).
    this.brandLink = page.getByRole('link', { name: 'UITAP', exact: true });

    // getByRole with exact: true enforces strict text matching.
    this.homeLink = page.getByRole('link', { name: 'Home', exact: true });

    // getByRole with a RegExp – matches any case variation.
    this.resourcesLink = page.getByRole('link', { name: /resources/i });

    // CSS tag selector – selects the first <ul> inside <nav>.
    this.navList = page.locator('nav ul');

    // getByText with exact: false – substring match on footer text.
    this.footerCopyrightText = page.getByText('Supported by', { exact: false });

    // XPath – attribute selector on href.
    this.apacheLicenseLink = page.locator('xpath=//a[@href="https://www.apache.org/licenses/LICENSE-2.0"]');
  }

  async goto() {
    await this.page.goto(this.url);
  }

  async navigateHome() {
    await this.homeLink.click();
  }
}
