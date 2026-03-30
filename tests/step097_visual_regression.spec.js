import { test, expect } from '@playwright/test';

const viewports = [
  { width: 375, height: 812, name: 'mobile' },
  { width: 768, height: 1024, name: 'tablet' },
  { width: 1280, height: 800, name: 'desktop' },
];

// Seeded random function for consistent snapshots
function seedRandom(seed) {
  return function() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

for (const vp of viewports) {
  test(`visual-regression-bubble-${vp.name}`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });

    // Inject seeded random
    await page.addInitScript(() => {
      const seed = 12345; // Fixed seed for reproducibility
      window.seededRandom = (function() {
        let s = seed;
        return function() {
          s = (s * 9301 + 49297) % 233280;
          return s / 233280;
        };
      })();

      // Override Math.random
      window.originalRandom = Math.random;
      Math.random = window.seededRandom;
    });

    await page.goto('http://localhost:5176');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    await expect(page).toHaveScreenshot(`bubble-${vp.name}.png`, {
      maxDiffPixelRatio: 0.001,
      animations: 'disabled',
    });
  });

  test(`visual-regression-binary-${vp.name}`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });

    // Inject seeded random
    await page.addInitScript(() => {
      const seed = 12345; // Fixed seed for reproducibility
      window.seededRandom = (function() {
        let s = seed;
        return function() {
          s = (s * 9301 + 49297) % 233280;
          return s / 233280;
        };
      })();

      // Override Math.random
      window.originalRandom = Math.random;
      Math.random = window.seededRandom;
    });

    await page.goto('http://localhost:5176');
    await page.waitForLoadState('networkidle');
    await page.getByRole('tab', { name: /이진/ }).click();
    await page.waitForTimeout(500);
    await expect(page).toHaveScreenshot(`binary-${vp.name}.png`, {
      maxDiffPixelRatio: 0.001,
      animations: 'disabled',
    });
  });
}
