import { expect, test } from '@playwright/test';

test('single-select dropdown opens without browser warnings or errors', async ({ page }) => {
  const diagnostics: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'warning' || message.type() === 'error') {
      diagnostics.push(`[${message.type()}] ${message.text()}`);
    }
  });
  page.on('pageerror', (error) => diagnostics.push(`[pageerror] ${error.message}`));

  await page.goto('/tests/browser/?dropdown');
  await page.getByRole('button', { name: 'open menu' }).click();
  await expect(page.getByRole('option', { name: 'Casper' })).toBeVisible();
  expect(diagnostics).toEqual([]);
});
