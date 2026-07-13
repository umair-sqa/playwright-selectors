import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * ScrollbarsPage — http://uitestingplayground.com/scrollbars
 *
 * A button hidden inside a nested scroll container (x + y).
 *
 * Selector variations demonstrated:
 *   - CSS ID (#hidingButton)
 *   - CSS [style*=] – parent container identified by style fragment
 *   - Chained locator (scrollable parent → button child)
 *   - XPath ancestor axis
 */
export class ScrollbarsPage extends BasePage {
  /** Hidden button – CSS ID */
  readonly hidingButton: Locator;

  /** Same – getByRole */
  readonly hidingButtonByRole: Locator;

  /** Same – XPath [@id] */
  readonly hidingButtonByXpath: Locator;

  /** Outer scroll container – identified by inline style fragment */
  readonly scrollContainer: Locator;

  /** Button located by chaining from scroll container */
  readonly hidingButtonChained: Locator;

  constructor(page: Page) {
    super(page, '/scrollbars');

    // ① CSS ID
    this.hidingButton = page.locator('#hidingButton');

    // ② getByRole
    this.hidingButtonByRole = page.getByRole('button', {
      name: 'Hiding Button',
      exact: true,
    });

    // ③ XPath [@id]
    this.hidingButtonByXpath = page.locator('xpath=//button[@id="hidingButton"]');

    // ④ Container – CSS [style*=] checks for partial style value
    this.scrollContainer = page.locator('[style*="overflow-y: scroll"]');

    // ⑤ Chained – finds button inside the scroll container
    this.hidingButtonChained = this.scrollContainer.getByRole('button', {
      name: 'Hiding Button',
    });
  }
}
