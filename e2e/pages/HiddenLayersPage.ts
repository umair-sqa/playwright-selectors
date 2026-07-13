import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * HiddenLayersPage — http://uitestingplayground.com/hiddenlayers
 *
 * A SPA-style container where clicking the green button pushes a new
 * overlay on top (z-index stacking). The button is identifiable only
 * by its CSS id (#greenButton) or its stable class.
 *
 * Selector variations demonstrated:
 *   - CSS ID selector (#greenButton)
 *   - CSS :not() pseudo-class
 *   - XPath position-based [@id]
 *   - locator with hasText option
 *   - CSS [style*=] attribute contains
 */
export class HiddenLayersPage extends BasePage {
  // ── Playground ────────────────────────────────────────────────────────────

  /** Green button – CSS ID selector (id is stable here, unlike DynamicIdPage) */
  readonly greenButton: Locator;

  /** Same button – role + exact name */
  readonly greenButtonByRole: Locator;

  /** Same button – XPath [@id] attribute match */
  readonly greenButtonByXpathId: Locator;

  /** SPA container – CSS ID */
  readonly spaContainer: Locator;

  /** The active (top) view – CSS descendant + :first-child */
  readonly topView: Locator;

  /** Any button NOT hidden by z-order – CSS :not() pseudo-class */
  readonly visibleButtons: Locator;

  constructor(page: Page) {
    super(page, '/hiddenlayers');

    // ① CSS ID selector – fastest and most specific
    this.greenButton = page.locator('#greenButton');

    // ② getByRole – semantic, resilient to DOM structure changes
    this.greenButtonByRole = page.getByRole('button', { name: 'Button', exact: true });

    // ③ XPath [@id] – attribute equality
    this.greenButtonByXpathId = page.locator('xpath=//button[@id="greenButton"]');

    // ④ CSS ID for container
    this.spaContainer = page.locator('#spa');

    // ⑤ Chained locator – div inside #spa with the highest z-index
    //    CSS [style*=] checks if the inline style contains "z-index"
    this.topView = page
      .locator('#spa')
      .locator('.spa-view[style*="z-index"]')
      .last();

    // ⑥ CSS :not() – all buttons that are NOT the green one
    this.visibleButtons = page.locator('button:not(#greenButton)');
  }
}
