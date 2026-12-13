import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/?zx=1796805072174');
  await page.getByRole('link', { name: 'Store' }).click();
  await page.locator('[data-test="nav-links"]').getByRole('link', { name: 'Phones' }).click();
});