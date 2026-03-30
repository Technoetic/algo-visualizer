import { test } from '@playwright/test';

const GRID_CSS = `
  body::before {
    content: '';
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background:
      repeating-linear-gradient(
        to right, rgba(255,255,255,0.15) 0px, rgba(255,255,255,0.15) 1px, transparent 1px, transparent 8px
      ),
      repeating-linear-gradient(
        to bottom, rgba(255,255,255,0.15) 0px, rgba(255,255,255,0.15) 1px, transparent 1px, transparent 8px
      );
    pointer-events: none;
    z-index: 99999;
  }
`;

test('grid-desktop-bubble', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('http://localhost:5174');
  await page.waitForLoadState('networkidle');
  await page.addStyleTag({ content: GRID_CSS });
  await page.screenshot({ path: 'step_archive/screenshots/grid/grid_desktop_bubble.png' });
});

test('grid-desktop-binary', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('http://localhost:5174');
  await page.waitForLoadState('networkidle');
  await page.getByRole('tab', { name: /이진/ }).click();
  await page.waitForTimeout(500);
  await page.addStyleTag({ content: GRID_CSS });
  await page.screenshot({ path: 'step_archive/screenshots/grid/grid_desktop_binary.png' });
});

test('grid-mobile-bubble', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('http://localhost:5174');
  await page.waitForLoadState('networkidle');
  await page.addStyleTag({ content: GRID_CSS });
  await page.screenshot({ path: 'step_archive/screenshots/grid/grid_mobile_bubble.png' });
});
