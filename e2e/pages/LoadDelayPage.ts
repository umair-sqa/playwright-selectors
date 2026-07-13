import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * LoadDelayPage — http://uitestingplayground.com/loaddelay
 *
 * The page itself loads with a 3-second delay. The button appears after load.
 *
 * Selector variations demonstrated:
 *   - getByRole('button') – preferred for dynamically appearing elements
 *   - CSS class selector
 *   - XPath text() exact match
 */
export class LoadDelayPage extends BasePage {
  /** Button that appears after page load delay – role selector */
  readonly delayedButton: Locator;

  /** Same – CSS class */
  readonly delayedButtonByCss: Locator;

  /** Same – XPath text() */
  readonly delayedButtonByXpath: Locator;

  constructor(page: Page) {
    super(page, '/loaddelay');

    // ① Role selector
    this.delayedButton = page.getByRole('button', {
      name: 'Button Appearing After Delay',
      exact: true,
    });

    // ② CSS class
    this.delayedButtonByCss = page.locator('button.btn-primary');

    // ③ XPath text()
    this.delayedButtonByXpath = page.locator(
      "xpath=//button[text()='Button Appearing After Delay']"
    );
  }
}
