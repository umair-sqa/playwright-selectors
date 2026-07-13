import { test, expect } from "@playwright/test";
import { ProgressBarPage } from "../pages/ProgressBarPage";

test.describe("ProgressBarPage", () => {
  let progressBar: ProgressBarPage;

  test.beforeEach(async ({ page }) => {
    progressBar = new ProgressBarPage(page);
    await progressBar.goto();
  });

  test("start and stop buttons resolve via role + exact name", async () => {
    await expect(progressBar.startButton).toBeVisible();
    await expect(progressBar.stopButton).toBeVisible();
  });

  test("progress bar resolves via ARIA role=progressbar", async () => {
    await expect(progressBar.progressBar).toBeVisible();
  });

  test("progress bar resolves via CSS class selector", async () => {
    await expect(progressBar.progressBarByCss).toBeVisible();
  });

  test("progress bar resolves via [aria-valuenow] attribute presence", async () => {
    await expect(progressBar.progressBarByAria).toHaveCount(1);
  });

  test('result label matches "Result:" via regex filter', async () => {
    await expect(progressBar.resultLabel).toBeVisible();
  });

  test("clicking start increases the progress value over time, stop halts it", async () => {
    test.setTimeout(30_000);
    await progressBar.startButton.click();

    await expect
      .poll(async () => progressBar.getProgressValue(), { timeout: 10_000 })
      .toBeGreaterThan(0);

    await progressBar.stopButton.click();
    const valueAfterStop = await progressBar.getProgressValue();

    await progressBar.page.waitForTimeout(1000);
    const valueLater = await progressBar.getProgressValue();

    expect(valueLater).toEqual(valueAfterStop);
  });

  test("result label only updates after Stop is clicked (not automatically at 100%)", async () => {
    test.setTimeout(60_000);
    // Static server-rendered state before any JS has run.
    await expect(progressBar.resultLabel).toHaveText("Result: n/a");

    await progressBar.startButton.click();
    // Start() immediately re-renders the label with a "duration: n/a" suffix.
    await expect(progressBar.resultLabel).toHaveText(
      "Result: n/a, duration: n/a"
    );

    await expect
      .poll(async () => progressBar.getProgressValue(), {
        timeout: 45_000,
        intervals: [500],
      })
      .toBeGreaterThanOrEqual(100);

    // Progress reached 100 on its own, but the result text is stale until Stop() runs.
    await expect(progressBar.resultLabel).toHaveText(
      "Result: n/a, duration: n/a"
    );

    await progressBar.stopButton.click();
    await expect(progressBar.resultLabel).toHaveText(
      /^Result: -?\d+, duration: \d+$/
    );
  });
});
