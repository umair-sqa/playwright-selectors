import { test, expect } from "@playwright/test";
import { DynamicTablePage } from "../pages/DynamicTablePage";

test.describe("DynamicTablePage", () => {
  let dynamicTable: DynamicTablePage;

  test.beforeEach(async ({ page }) => {
    dynamicTable = new DynamicTablePage(page);
    await dynamicTable.goto();
  });

  test("table resolves via ARIA role=table + accessible name", async () => {
    await expect(dynamicTable.taskTable).toBeVisible();
  });

  test("column headers resolve as a multi-element collection", async () => {
    const count = await dynamicTable.columnHeaders.count();
    expect(count).toBeGreaterThan(1);
  });

  test("CPU and Name headers resolve via role + exact name", async () => {
    await expect(dynamicTable.cpuHeader).toBeVisible();
    await expect(dynamicTable.nameHeader).toBeVisible();
  });

  test("column order shuffles across reloads (never hardcode column index)", async ({
    page,
  }) => {
    const before = await dynamicTable.columnHeaders.allInnerTexts();
    await page.reload();
    const dynamicTableAfter = new DynamicTablePage(page);
    const after = await dynamicTableAfter.columnHeaders.allInnerTexts();
    // Column set is identical, but this assertion documents that order/values
    // may change; we only assert the set of header names is stable.
    expect(new Set(after)).toEqual(new Set(before));
  });

  test("data rows exclude the header row via filter({ hasNot })", async () => {
    const rowCount = await dynamicTable.dataRows.count();
    const headerCount = await dynamicTable.columnHeaders.count();
    const totalRows = await dynamicTable.page.getByRole("row").count();
    expect(rowCount).toEqual(totalRows - 1);
    expect(headerCount).toBeGreaterThan(0);
  });

  test("Chrome row resolves via filter({ hasText })", async () => {
    await expect(dynamicTable.chromeRow).toHaveCount(1);
  });

  test("Chrome CPU label resolves and reflects the table CPU value", async () => {
    // getCellValue() returns the cell's raw text, which already includes "%".
    const cpuValue = await dynamicTable.getCellValue("Chrome", "CPU");
    await expect(dynamicTable.chromeCpuLabel).toHaveText(
      `Chrome CPU: ${cpuValue}`
    );
  });

  test("getCellValue() dynamically resolves cell values regardless of column order", async () => {
    const name = await dynamicTable.getCellValue("Chrome", "Name");
    expect(name).toEqual("Chrome");
  });
});
