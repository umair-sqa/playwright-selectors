import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * ClickPage — http://uitestingplayground.com/click
 *
 * A button that ignores synthetic DOM click events; only physical mouse
 * clicks work. Use page.click() (not dispatchEvent).
 *
 * Selector variations demonstrated:
 *   - CSS ID selector (#badButton)
 *   - CSS class + ID combined
 *   - getByRole with exact
 *   - XPath [@id]
 *   - CSS [type="button"] attribute selector
 */
export class ClickPage extends BasePage {
  /** The tricky button – CSS ID */
  readonly badButton: Locator;

  /** Same – CSS ID + class composition */
  readonly badButtonByCssCombo: Locator;

  /** Same – getByRole */
  readonly badButtonByRole: Locator;

  /** Same – XPath [@id] */
  readonly badButtonByXpath: Locator;

  /** Same – CSS [type] attribute selector */
  readonly badButtonByType: Locator;

  constructor(page: Page) {
    super(page, '/click');

    // ① CSS ID – the most direct selector
    this.badButton = page.locator('#badButton');

    // ② CSS ID + class combo – more specific
    this.badButtonByCssCombo = page.locator('button#badButton.btn-primary');

    // ③ getByRole
    this.badButtonByRole = page.getByRole('button', {
      name: 'Button That Ignores DOM Click Event',
      exact: true,
    });

    // ④ XPath [@id]
    this.badButtonByXpath = page.locator('xpath=//button[@id="badButton"]');

    // ⑤ CSS [type="button"] – selects all type=button elements
    //    .filter() narrows to the specific one by text
    this.badButtonByType = page
      .locator('[type="button"]')
      .filter({ hasText: 'Button That Ignores DOM Click Event' });
  }
}
