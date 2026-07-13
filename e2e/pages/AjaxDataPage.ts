import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * AjaxDataPage — http://uitestingplayground.com/ajax
 *
 * Clicking the button fires an AJAX request; a label appears after ~15 s.
 *
 * Selector variations demonstrated:
 *   - CSS ID selector (#ajaxButton)
 *   - CSS ID selector (#content) for the loaded content area
 *   - CSS #spinner – the loading spinner
 *   - XPath [@id] attribute
 *   - locator with hasText for dynamic content
 */
export class AjaxDataPage extends BasePage {
  /** Trigger button – CSS ID */
  readonly ajaxButton: Locator;

  /** Same – getByRole */
  readonly ajaxButtonByRole: Locator;

  /** Spinner icon – CSS ID + display:none initially */
  readonly spinner: Locator;

  /** Content div that receives AJAX response – CSS ID */
  readonly contentArea: Locator;

  /**
   * Dynamically loaded message inside #content.
   * Rendered as <p class="bg-success">, not a <label> element.
   * Use page.waitForSelector or expect(locator).toBeVisible() before asserting.
   */
  readonly loadedLabel: Locator;

  constructor(page: Page) {
    super(page, '/ajax');

    // ① CSS ID – fastest lookup
    this.ajaxButton = page.locator('#ajaxButton');

    // ② getByRole – semantic alternative
    this.ajaxButtonByRole = page.getByRole('button', {
      name: 'Button Triggering AJAX Request',
      exact: true,
    });

    // ③ CSS ID for spinner
    this.spinner = page.locator('#spinner');

    // ④ CSS ID for content container
    this.contentArea = page.locator('#content');

    // ⑤ Chained locator – the <p> that appears inside #content after ~15s
    this.loadedLabel = page.locator('#content').locator('p');
  }
}
