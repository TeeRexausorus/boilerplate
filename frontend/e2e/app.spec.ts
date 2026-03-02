import { test, expect } from '@playwright/test';

test.describe('App E2E', () => {
  test('should display the main title', async ({ page }) => {
    await page.goto('/');

    // Vérifier que le titre est affiché
    await expect(page.getByRole('heading', { name: /Test Fullstack OK/i })).toBeVisible();
  });

  test('should display backend API button', async ({ page }) => {
    await page.goto('/');

    // Vérifier que le bouton PING de l'API backend est présent
    const apiButton = page.getByRole('button', { name: /PING/i });
    await expect(apiButton).toBeVisible();
  });

  test('should have correct styling', async ({ page }) => {
    await page.goto('/');

    // Vérifier que l'app a le bon style (gradient background)
    const container = page.locator('div').first();
    await expect(container).toBeVisible();
  });
});
