import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const viewports = [
  { width: 375, height: 812, name: 'mobile' },
  { width: 1280, height: 800, name: 'desktop' },
];

for (const vp of viewports) {
  test(`axe-bubble-${vp.name}`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('http://localhost:5174');
    await page.waitForLoadState('networkidle');
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    if (results.violations.length > 0) {
      console.log('VIOLATIONS:', JSON.stringify(results.violations.map(v => ({
        id: v.id, impact: v.impact, description: v.description,
        nodes: v.nodes.map(n => n.html).slice(0, 2)
      })), null, 2));
    }
    expect(results.violations).toHaveLength(0);
  });

  test(`axe-binary-${vp.name}`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('http://localhost:5174');
    await page.waitForLoadState('networkidle');
    await page.getByRole('tab', { name: /이진/ }).click();
    await page.waitForTimeout(500);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    if (results.violations.length > 0) {
      console.log('VIOLATIONS:', JSON.stringify(results.violations.map(v => ({
        id: v.id, impact: v.impact, description: v.description,
        nodes: v.nodes.map(n => n.html).slice(0, 2)
      })), null, 2));
    }
    expect(results.violations).toHaveLength(0);
  });
}
