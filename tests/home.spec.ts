import { test, expect } from '@playwright/test';

test('a home mostra o título e as seções principais', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('full stack');
  for (const name of ['Trajetória', 'Conquistas', 'Projeto', 'Sobre']) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible();
  }
});

test('os links de contato estão presentes', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(1);
  await expect(page.locator('a[href="https://github.com/ca2sy"]').first()).toBeVisible();
});
