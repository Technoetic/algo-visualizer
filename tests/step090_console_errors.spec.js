const { test, expect } = require('@playwright/test');

test.setTimeout(120000);

test('Collect console errors and page errors from app', async ({ page }) => {
  // 에러 수집용 배열
  const collectedErrors = {
    consoleErrors: [],
    consoleWarnings: [],
    pageErrors: [],
    failedRequests: []
  };

  // console 메시지 수집
  page.on('console', msg => {
    const entry = {
      type: msg.type(),
      text: msg.text(),
      location: msg.location()
    };

    if (msg.type() === 'error') {
      collectedErrors.consoleErrors.push(entry);
    } else if (msg.type() === 'warning') {
      collectedErrors.consoleWarnings.push(entry);
    }
  });

  // 페이지 에러 수집
  page.on('pageerror', error => {
    collectedErrors.pageErrors.push({
      name: error.name,
      message: error.message,
      stack: error.stack?.substring(0, 200)
    });
  });

  // 요청 실패 수집
  page.on('requestfailed', request => {
    collectedErrors.failedRequests.push({
      url: request.url(),
      method: request.method(),
      failure: request.failure()?.errorText || 'unknown'
    });
  });

  console.log('=== TEST START: Console Error Collection ===');

  try {
    // 1. 초기 페이지 로드
    console.log('1. Loading initial page...');
    await page.goto('http://localhost:5174', { waitUntil: 'load', timeout: 30000 });
    await page.waitForTimeout(500);
    console.log('Initial page loaded');

    // 2. 이진탐색 탭 찾기 및 UI 스캔
    console.log('2. Scanning UI elements...');
    const buttons = await page.locator('button').count().catch(() => 0);
    console.log(`Found ${buttons} buttons`);

    // 3. 재생 버튼 찾기 및 클릭 시도
    console.log('3. Testing play button...');
    const playBtn = await page.locator('button').filter({ hasText: /play|재생|Play/ }).first();
    if (await playBtn.count() > 0) {
      await playBtn.click({ timeout: 5000 }).catch(() => console.log('Play click failed'));
      await page.waitForTimeout(1500);
    } else {
      console.log('No play button found');
    }

    // 4. 일시정지 버튼
    console.log('4. Testing pause button...');
    const pauseBtn = await page.locator('button').filter({ hasText: /pause|일시정지|Pause/ }).first();
    if (await pauseBtn.count() > 0) {
      await pauseBtn.click({ timeout: 5000 }).catch(() => console.log('Pause click failed'));
      await page.waitForTimeout(300);
    }

    // 5. 탭 전환 (이진탐색)
    console.log('5. Switching tabs...');
    const tabs = await page.locator('[role="tab"], button:has-text("이진탐색")').all();
    if (tabs.length > 1) {
      await tabs[1].click({ timeout: 5000 }).catch(() => console.log('Tab click failed'));
      await page.waitForTimeout(500);
    }

    // 6. 검색 입력
    console.log('6. Testing search input...');
    const input = await page.locator('input[type="number"], input[type="text"]').first();
    if (await input.count() > 0) {
      await input.fill('5', { timeout: 5000 }).catch(() => console.log('Input fill failed'));
      await page.waitForTimeout(200);
    }

    // 7. 슬라이더 테스트
    console.log('7. Testing slider...');
    const slider = await page.locator('input[type="range"]').first();
    if (await slider.count() > 0) {
      await slider.fill('50', { timeout: 5000 }).catch(() => console.log('Slider failed'));
      await page.waitForTimeout(200);
    }

    // 8. 새 배열/리셋 버튼
    console.log('8. Testing new array button...');
    const resetBtn = await page.locator('button').filter({ hasText: /new|새|reset|Reset/ }).first();
    if (await resetBtn.count() > 0) {
      await resetBtn.click({ timeout: 5000 }).catch(() => console.log('Reset click failed'));
      await page.waitForTimeout(500);
    }

  } catch (e) {
    console.log('Test error:', e.message);
  }

  console.log('=== TEST END ===');

  // 에러 요약 출력
  console.log('\n=== ERROR SUMMARY ===');
  console.log(`Console Errors: ${collectedErrors.consoleErrors.length}`);
  console.log(`Console Warnings: ${collectedErrors.consoleWarnings.length}`);
  console.log(`Page Errors: ${collectedErrors.pageErrors.length}`);
  console.log(`Failed Requests: ${collectedErrors.failedRequests.length}`);

  // 상세 정보
  if (collectedErrors.consoleErrors.length > 0) {
    console.log('\n--- Console Errors ---');
    collectedErrors.consoleErrors.forEach((e, i) => {
      console.log(`[${i}] ${e.text}`);
    });
  }

  if (collectedErrors.consoleWarnings.length > 0) {
    console.log('\n--- Console Warnings ---');
    collectedErrors.consoleWarnings.forEach((w, i) => {
      console.log(`[${i}] ${w.text}`);
    });
  }

  if (collectedErrors.pageErrors.length > 0) {
    console.log('\n--- Page Errors ---');
    collectedErrors.pageErrors.forEach((e, i) => {
      console.log(`[${i}] ${e.name}: ${e.message}`);
    });
  }

  if (collectedErrors.failedRequests.length > 0) {
    console.log('\n--- Failed Requests ---');
    collectedErrors.failedRequests.forEach((r, i) => {
      console.log(`[${i}] ${r.method} ${r.url}`);
    });
  }

  // 파일 저장
  const fs = require('fs');
  const path = require('path');
  const outputDir = path.join(__dirname, '..', 'step_archive', 'outputs');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const results = {
    timestamp: new Date().toISOString(),
    appUrl: 'http://localhost:5174',
    errors: collectedErrors,
    summary: {
      totalConsoleErrors: collectedErrors.consoleErrors.length,
      totalConsoleWarnings: collectedErrors.consoleWarnings.length,
      totalPageErrors: collectedErrors.pageErrors.length,
      totalFailedRequests: collectedErrors.failedRequests.length
    }
  };

  fs.writeFileSync(
    path.join(outputDir, 'step090_errors.json'),
    JSON.stringify(results, null, 2)
  );

  console.log(`\nResults saved to ${outputDir}/step090_errors.json`);
});
