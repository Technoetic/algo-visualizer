import { test } from '@playwright/test';

test('regression-desktop-bubble', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('http://localhost:5174');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'step_archive/screenshots/regression/current_desktop_bubble.png' });
});

test('regression-desktop-binary', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('http://localhost:5174');
  await page.waitForLoadState('networkidle');
  await page.getByRole('tab', { name: /이진/ }).click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'step_archive/screenshots/regression/current_desktop_binary.png' });
});

test('regression-mobile-bubble', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('http://localhost:5174');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'step_archive/screenshots/regression/current_mobile_bubble.png' });
});
