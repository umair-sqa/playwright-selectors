import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * DynamicTablePage — http://uitestingplayground.com/dynamictable
 *
 * Columns shuffle on every reload; data values are random.
 * Tests must locate cells dynamically based on header position.
 *
 * Selector variations demonstrated:
 *   - ARIA role="table" / columnheader / row / cell
 *   - getByRole('columnheader') + exact
 *   - getByRole('row') scoped to process name
 *   - Dynamic column index lookup helper
 *   - XPath preceding-sibling count trick
 */
export class DynamicTablePage extends BasePage {
  // ── Table structure ───────────────────────────────────────────────────────

  /** Entire table – role selector */
  readonly taskTable: Locator;

  /** All column headers – role selector */
  readonly columnHeaders: Locator;

  /** "CPU" column header – role + exact name */
  readonly cpuHeader: Locator;

  /** "Name" column header */
  readonly nameHeader: Locator;

  /** All data rows – role row, excluding the header row */
  readonly dataRows: Locator;

  /** Chrome process row – role row with name matching "Chrome" */
  readonly chromeRow: Locator;

  /** Yellow label below the table showing Chrome CPU value */
  readonly chromeCpuLabel: Locator;

  constructor(page: Page) {
    super(page, '/dynamictable');

    // ① ARIA role="table"
    this.taskTable = page.getByRole('table', { name: 'Tasks' });

    // ② All columnheaders – collection locator (not strict, needs .nth() etc.)
    this.columnHeaders = page.getByRole('columnheader');

    // ③ Specific header – role + exact
    this.cpuHeader = page.getByRole('columnheader', { name: 'CPU', exact: true });
    this.nameHeader = page.getByRole('columnheader', { name: 'Name', exact: true });

    // ④ All data rows – role=row filtered to exclude the header row
    //    filter({ hasNot: page.getByRole('columnheader') }) removes header rows
    this.dataRows = page
      .getByRole('row')
      .filter({ hasNot: page.getByRole('columnheader') });

    // ⑤ Chrome row – filter by text content (partial match)
    this.chromeRow = page.getByRole('row').filter({ hasText: 'Chrome' });

    // ⑥ Yellow label – CSS paragraph containing CPU value text
    this.chromeCpuLabel = page.locator('p').filter({ hasText: /Chrome CPU:/ });
  }

  /**
   * Returns the cell value for a specific process + column header combination.
   * Demonstrates dynamic column-index lookup using ARIA roles.
   */
  async getCellValue(processName: string, columnName: string): Promise<string> {
    // Find which column index "columnName" is in
    const headers = this.page.getByRole('columnheader');
    const count = await headers.count();
    let colIndex = -1;
    for (let i = 0; i < count; i++) {
      const text = await headers.nth(i).innerText();
      if (text.trim() === columnName) {
        colIndex = i;
        break;
      }
    }
    if (colIndex === -1) throw new Error(`Column "${columnName}" not found`);

    // Find the row by process name, then get the Nth cell
    const row = this.page.getByRole('row').filter({ hasText: processName });
    const cells = row.getByRole('cell');
    return (await cells.nth(colIndex).innerText()).trim();
  }
}
