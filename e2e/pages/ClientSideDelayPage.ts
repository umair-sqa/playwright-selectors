import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * ClientSideDelayPage — http://uitestingplayground.com/clientdelay
 *
 * Same structure as AjaxDataPage but the delay is caused by heavy JS (not network).
 *
 * Selector variations demonstrated:
 *   - CSS ID with chained descendant
 *   - XPath following-sibling axis
 *   - CSS [onclick] attribute selector
 */
export class ClientSideDelayPage extends BasePage {
  /** Trigger button – CSS ID */
  readonly triggerButton: Locator;

  /** Same – CSS [onclick] attribute selector */
  readonly triggerButtonByOnclick: Locator;

  /** Same – XPath attribute */
  readonly triggerButtonByXpath: Locator;

  /** Spinner */
  readonly spinner: Locator;

  /** Content area that receives generated label */
  readonly contentArea: Locator;

  /** The generated message – a <p> rendered inside #content, like AjaxDataPage */
  readonly generatedLabel: Locator;

  constructor(page: Page) {
    super(page, '/clientdelay');

    // ① CSS ID
    this.triggerButton = page.locator('#ajaxButton');

    // ② CSS attribute selector – [attr=value] exact match on onclick value
    this.triggerButtonByOnclick = page.locator('[onclick="CreateLabel()"]');

    // ③ XPath attribute
    this.triggerButtonByXpath = page.locator('xpath=//button[@id="ajaxButton"]');

    this.spinner = page.locator('#spinner');
    this.contentArea = page.locator('#content');

    // ④ Chained locator – the <p> that appears inside #content after ~15s
    this.generatedLabel = page.locator('#content').locator('p');
  }
}
