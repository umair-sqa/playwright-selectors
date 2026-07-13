import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * ClassAttributePage — http://uitestingplayground.com/classattr
 *
 * Three buttons that all have the same text ("Button") but different classes:
 *   btn-warning  (orange / default)
 *   btn-success  (green)
 *   btn-primary  (blue – the "primary" target)
 *
 * Selector variations demonstrated:
 *   - CSS multi-class selectors (button.btn.btn-primary)
 *   - XPath contains(@class) pitfall vs safe concat trick
 *   - .nth() / .first() / .last()
 *   - locator().filter({ has }) – filter by child locator
 *   - locator().and() – AND composition
 */
export class ClassAttributePage extends BasePage {
  // ── All three buttons ────────────────────────────────────────────────────

  /** All buttons in the playground – text is identical for all three */
  readonly allButtons: Locator;

  /** First button (orange) – .first() */
  readonly firstButton: Locator;

  /** Last button – .last() */
  readonly lastButton: Locator;

  /** Second button (green) – .nth(1) */
  readonly secondButton: Locator;

  // ── Primary (blue) button – multiple equivalent selectors ────────────────

  /** CSS multi-class: requires ALL listed classes to be present */
  readonly primaryButtonByCssClass: Locator;

  /**
   * WRONG XPath – fails when class list contains more than "btn-primary".
   * Kept here as a documented anti-pattern reference.
   */
  readonly primaryButtonByXpathWrong: Locator;

  /**
   * CORRECT XPath – concat trick ensures whole-word class matching.
   * Works regardless of the number of classes in the attribute.
   */
  readonly primaryButtonByXpathSafe: Locator;

  /** CSS attribute contains selector [class*="btn-primary"] */
  readonly primaryButtonByCssAttrContains: Locator;

  /**
   * .and() composition – button that is BOTH a generic button AND has btn-primary.
   * Equivalent to: page.locator('button.btn-primary')
   */
  readonly primaryButtonByAnd: Locator;

  constructor(page: Page) {
    super(page, '/classattr');

    // All buttons whose text is "Button" – returns a Locator with 3 matches.
    this.allButtons = page.getByRole('button', { name: 'Button', exact: true });

    // Positional selectors
    this.firstButton = this.allButtons.first();
    this.secondButton = this.allButtons.nth(1);
    this.lastButton = this.allButtons.last();

    // ① CSS multi-class – button must have BOTH btn AND btn-primary
    this.primaryButtonByCssClass = page.locator('button.btn.btn-primary');

    // ② XPath WRONG – will not find the button if extra classes are present
    this.primaryButtonByXpathWrong = page.locator("xpath=//button[@class='btn-primary']");

    // ③ XPath SAFE – whole-word class match
    this.primaryButtonByXpathSafe = page.locator(
      "xpath=//button[contains(concat(' ', normalize-space(@class), ' '), ' btn-primary ')]"
    );

    // ④ CSS [class*=] – attribute value contains substring (fragile but simple)
    this.primaryButtonByCssAttrContains = page.locator('[class*="btn-primary"]');

    // ⑤ .and() – intersection of two locators
    this.primaryButtonByAnd = page
      .getByRole('button', { name: 'Button', exact: true })
      .and(page.locator('.btn-primary'));
  }
}
