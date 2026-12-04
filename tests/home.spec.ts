import { test, expect } from '@playwright/test';

test('a home mostra o título e as seções principais', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('full stack');
  for (const name of ['Trajetória', 'Conquistas', 'Certificados', 'Projeto', 'Sobre']) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible();
  }
});

test('a seção de certificados oferece os 12 PDFs', async ({ page }) => {
  await page.goto('/');
  const certificateLinks = page.locator('#certificados a[href$=".pdf"]');
  await expect(certificateLinks).toHaveCount(12);
  await expect(certificateLinks.first()).toHaveAttribute('target', '_blank');
  await expect(page.getByRole('heading', { name: 'Monitoria em Programação Orientada a Objetos (POO)' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Monitoria em Engenharia de Software' })).toBeVisible();
});

test('os links de contato estão presentes', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(1);
  await expect(page.locator('a[href="https://github.com/ca2sy"]').first()).toBeVisible();
});
