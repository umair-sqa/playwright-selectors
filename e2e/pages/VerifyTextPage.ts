import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * VerifyTextPage — http://uitestingplayground.com/verifytext
 *
 * The "Welcome UserName!" span has whitespace-padded text in the DOM.
 * Searching with plain text fails; normalize-space() is needed.
 *
 * Selector variations demonstrated:
 *   - getByText with exact: false (tolerant whitespace matching)
 *   - XPath normalize-space() – trims DOM whitespace
 *   - XPath [.=] exact child text vs [normalize-space(.)=]
 *   - CSS descendant to scope search
 */
export class VerifyTextPage extends BasePage {
  // ── Playground ────────────────────────────────────────────────────────────

  /**
   * The target span – getByText with exact: false matches substrings
   * and ignores surrounding whitespace.
   */
  readonly welcomeSpan: Locator;

  /** Same – getByText with regex (most robust for padded/dynamic text) */
  readonly welcomeSpanByRegex: Locator;

  /**
   * WRONG XPath – [.='Welcome UserName!'] fails when DOM has padding spaces.
   * Kept as anti-pattern reference.
   */
  readonly welcomeSpanXpathWrong: Locator;

  /**
   * CORRECT XPath – normalize-space(.) strips surrounding whitespace.
   */
  readonly welcomeSpanXpathSafe: Locator;

  /** Inner <span> "UserName" – nested role/text selector */
  readonly userNameSpan: Locator;

  /** Blue container – CSS class */
  readonly blueContainer: Locator;

  constructor(page: Page) {
    super(page, '/verifytext');

    // ① getByText exact: false – Playwright's built-in normalization handles whitespace.
    // Scoped to .bg-primary: the page also renders unrelated <code> snippets
    // elsewhere containing the literal string "Welcome UserName!" (as XPath
    // examples), which would otherwise cause a strict-mode violation.
    this.welcomeSpan = page.locator('.bg-primary').getByText('Welcome UserName!', { exact: false });

    // ② Regex – most resilient, handles any whitespace variation
    this.welcomeSpanByRegex = page.locator('.bg-primary').getByText(/Welcome\s+UserName!/);

    // ③ XPath WRONG (exact match fails with whitespace padding)
    this.welcomeSpanXpathWrong = page.locator(
      "xpath=//span[.='Welcome UserName!']"
    );

    // ④ XPath CORRECT (normalize-space)
    this.welcomeSpanXpathSafe = page.locator(
      "xpath=//span[normalize-space(.)='Welcome UserName!']"
    );

    // ⑤ CSS descendant to scope the "UserName" span
    this.userNameSpan = page.locator('.bg-primary span span');

    // ⑥ Blue container
    this.blueContainer = page.locator('.bg-primary');
  }
}
