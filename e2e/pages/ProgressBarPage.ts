import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * ProgressBarPage — http://uitestingplayground.com/progressbar
 *
 * Selector variations demonstrated:
 *   - getByRole('progressbar') – WAI-ARIA progressbar role
 *   - getByRole('button') with exact names
 *   - CSS .progress-bar class
 *   - [aria-valuenow] attribute selector
 *   - getByText regex for dynamic result label
 */
export class ProgressBarPage extends BasePage {
  /** Start button */
  readonly startButton: Locator;

  /** Stop button */
  readonly stopButton: Locator;

  /** Progress bar – ARIA role */
  readonly progressBar: Locator;

  /** Progress bar – CSS class (Bootstrap) */
  readonly progressBarByCss: Locator;

  /** Progress bar – [aria-valuenow] attribute presence check */
  readonly progressBarByAria: Locator;

  /** Result paragraph below the bar */
  readonly resultLabel: Locator;

  constructor(page: Page) {
    super(page, '/progressbar');

    // ① getByRole buttons
    this.startButton = page.getByRole('button', { name: 'Start', exact: true });
    this.stopButton = page.getByRole('button', { name: 'Stop', exact: true });

    // ② WAI-ARIA progressbar role
    this.progressBar = page.getByRole('progressbar');

    // ③ CSS class selector
    this.progressBarByCss = page.locator('.progress-bar');

    // ④ CSS attribute presence – [aria-valuenow] exists on active progress bars
    this.progressBarByAria = page.locator('[aria-valuenow]');

    // ⑤ getByText regex – matches "Result: n/a" or "Result: 75%"
    this.resultLabel = page.locator('p').filter({ hasText: /Result:/ });
  }

  /** Returns the current progress value as a number (0–100). */
  async getProgressValue(): Promise<number> {
    const val = await this.progressBar.getAttribute('aria-valuenow');
    return Number(val ?? 0);
  }
}
