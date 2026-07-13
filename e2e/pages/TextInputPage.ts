import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * TextInputPage — http://uitestingplayground.com/textinput
 *
 * The button rename only applies if the input's 'input' and 'change' event
 * values match. Modern Playwright's .fill() dispatches both events, so it
 * works here too — despite this page historically being cited as a
 * "keyboard events only" .fill() gotcha.
 *
 * Selector variations demonstrated:
 *   - getByLabel – matches <label>Set New Button Name</label> → <input>
 *   - getByPlaceholder – matches placeholder="MyButton"
 *   - getByRole('textbox') with name
 *   - CSS [placeholder] attribute selector
 *   - XPath following-sibling
 *   - Chained locator (label parent → input sibling)
 */
export class TextInputPage extends BasePage {
  // ── Input field ─────────────────────────────────────────────────────────

  /** By associated <label> text – preferred semantic selector */
  readonly newNameInput: Locator;

  /** By placeholder text */
  readonly newNameInputByPlaceholder: Locator;

  /** By role textbox with accessible name (label text) */
  readonly newNameInputByRole: Locator;

  /** CSS [placeholder] attribute selector */
  readonly newNameInputByAttr: Locator;

  /** XPath – input following its label sibling */
  readonly newNameInputByXpath: Locator;

  // ── Button ───────────────────────────────────────────────────────────────

  /** The button whose name changes after typing – role + current default name */
  readonly changeableButton: Locator;

  constructor(page: Page) {
    super(page, '/textinput');

    // ① getByLabel – associates via <label for="..."> or wrapping <label>
    this.newNameInput = page.getByLabel('Set New Button Name');

    // ② getByPlaceholder – matches placeholder attribute value
    this.newNameInputByPlaceholder = page.getByPlaceholder('MyButton', { exact: true });

    // ③ getByRole textbox – accessible name comes from the visible label
    this.newNameInputByRole = page.getByRole('textbox', { name: 'Set New Button Name' });

    // ④ CSS attribute selector – [placeholder="MyButton"]
    this.newNameInputByAttr = page.locator('[placeholder="MyButton"]');

    // ⑤ XPath following-sibling – input after the label node
    this.newNameInputByXpath = page.locator(
      'xpath=//label[normalize-space(text())="Set New Button Name"]/following-sibling::input[1]'
    );

    // Button – use regex to handle dynamic name changes during tests
    this.changeableButton = page.getByRole('button').filter({
      hasText: /Button That Should Change/,
    });
  }
}
