import { test } from '@playwright/test';

function luminance(r, g, b) {
  return [r, g, b].reduce((acc, c, i) => {
    c = c / 255;
    const v = c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    return acc + v * [0.2126, 0.7152, 0.0722][i];
  }, 0);
}

function contrastRatio(l1, l2) {
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

async function checkContrast(page) {
  return await page.evaluate(() => {
    function parseRgb(str) {
      const m = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      return m ? [+m[1], +m[2], +m[3]] : null;
    }
    function lum(r, g, b) {
      return [r, g, b].reduce((acc, c, i) => {
        c = c / 255;
        const v = c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
        return acc + v * [0.2126, 0.7152, 0.0722][i];
      }, 0);
    }
    function ratio(rgb1, rgb2) {
      const l1 = lum(...rgb1), l2 = lum(...rgb2);
      return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);
    }
    function getBg(el) {
      let cur = el;
      while (cur) {
        const bg = window.getComputedStyle(cur).backgroundColor;
        if (bg && bg !== 'transparent' && !bg.includes(', 0)')) {
          const rgb = parseRgb(bg);
          if (rgb) return rgb;
        }
        cur = cur.parentElement;
      }
      return [15, 23, 42]; // #0f172a fallback
    }
    const sel = 'p, span, td, th, h1, h2, h3, h4, h5, h6, button, label, li, div[class]';
    const failures = [];
    for (const el of document.querySelectorAll(sel)) {
      const text = el.innerText?.trim();
      if (!text || text.length < 2) continue;
      const style = window.getComputedStyle(el);
      const fgRgb = parseRgb(style.color);
      if (!fgRgb) continue;
      const bgRgb = getBg(el);
      const r = ratio(fgRgb, bgRgb);
      const fs = parseFloat(style.fontSize);
      const fw = parseInt(style.fontWeight) || 400;
      const isLarge = fs >= 24 || (fs >= 18.67 && fw >= 700);
      const threshold = isLarge ? 3.0 : 4.5;
      if (r < threshold) {
        failures.push({
          text: text.substring(0, 40),
          fg: `rgb(${fgRgb})`,
          bg: `rgb(${bgRgb})`,
          ratio: Math.round(r*100)/100,
          threshold,
          tag: el.tagName + (el.className ? '.' + el.className.split(' ')[0] : '')
        });
      }
    }
    return failures;
  });
}

const viewports = [
  { width: 375, height: 812, name: 'mobile' },
  { width: 1280, height: 800, name: 'desktop' },
];

for (const vp of viewports) {
  for (const tab of ['bubble', 'binary']) {
    test(`contrast-${tab}-${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('http://localhost:5174');
      await page.waitForLoadState('networkidle');
      if (tab === 'binary') {
        await page.getByRole('tab', { name: /이진/ }).click();
        await page.waitForTimeout(500);
      }
      const failures = await checkContrast(page);
      if (failures.length > 0) {
        console.log(`[${tab}-${vp.name}] Contrast failures:`, JSON.stringify(failures.slice(0, 10), null, 2));
      }
      // 결과만 출력, 실패해도 계속 진행
      console.log(`[${tab}-${vp.name}] Failures: ${failures.length}`);
    });
  }
}
