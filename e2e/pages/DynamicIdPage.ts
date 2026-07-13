import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * DynamicIdPage — http://uitestingplayground.com/dynamicid
 *
 * Key point: the button has a DYNAMIC id that changes on every render.
 * Never use `#id` here — use stable semantic selectors instead.
 *
 * Selector variations demonstrated:
 *   - getByRole('button') – preferred for dynamic-id scenarios
 *   - getByText – fallback text match
 *   - CSS class selector (.btn-primary)
 *   - XPath contains(@class) – safe multi-class check
 *   - XPath normalize-space(text()) – trims surrounding whitespace
 */
export class DynamicIdPage extends BasePage {
  // ── Playground ────────────────────────────────────────────────────────────

  /**
   * Primary way – role + accessible name.
   * Stable even when the id changes every render.
   */
  readonly dynamicButton: Locator;

  /**
   * Fallback – exact text content.
   * getByText is strict when exact: true.
   */
  readonly dynamicButtonByText: Locator;

  /**
   * CSS class selector – works because the class list is stable.
   * NOTE: avoid class-only selectors when multiple elements share the class.
   */
  readonly dynamicButtonByCss: Locator;

  /**
   * XPath – safe class membership check using concat trick.
   * Handles elements with multiple classes (e.g. "btn btn-primary btn-test").
   */
  readonly dynamicButtonByXpathClass: Locator;

  /**
   * XPath – normalize-space removes leading/trailing whitespace from text.
   */
  readonly dynamicButtonByXpathText: Locator;

  constructor(page: Page) {
    super(page, '/dynamicid');

    // ① Role selector (most resilient – completely ignores DOM id)
    this.dynamicButton = page.getByRole('button', {
      name: 'Button with Dynamic ID',
      exact: true,
    });

    // ② getByText – matches visible text content
    this.dynamicButtonByText = page.getByText('Button with Dynamic ID', { exact: true });

    // ③ CSS class selector – btn-primary is stable on this page
    this.dynamicButtonByCss = page.locator('button.btn-primary');

    // ④ XPath class membership – handles "btn btn-primary btn-test" multi-class
    this.dynamicButtonByXpathClass = page.locator(
      "xpath=//button[contains(concat(' ', normalize-space(@class), ' '), ' btn-primary ')]"
    );

    // ⑤ XPath normalize-space on text node
    this.dynamicButtonByXpathText = page.locator(
      "xpath=//button[normalize-space(text())='Button with Dynamic ID']"
    );
  }
}
