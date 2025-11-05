const { chromium } = require('playwright');

async function checkStage2() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    console.log('Navigating to Clean Pipeline Interface...');
    await page.goto('http://localhost:5174/', { waitUntil: 'networkidle' });

    // Click on Clean Pipeline Interface
    await page.click('text=Clean Pipeline Interface', { timeout: 5000 });
    await page.waitForTimeout(2000);

    // Click specifically on the Stage 2 button in the left sidebar
    console.log('Clicking on Stage 2 in sidebar...');
    await page.click('[data-stage="2"], .stage-2, button:has-text("Stage 2")', { timeout: 5000 });
    await page.waitForTimeout(3000);

    // Take screenshot
    await page.screenshot({
      path: 'stage2_detailed.png',
      fullPage: true
    });
    console.log('Stage 2 detailed screenshot saved');

    // Try to find AI Agents content
    const hasAIAgents = await page.locator('text=AI Agents Portfolio').count();
    const hasQualityAgent = await page.locator('text=Quality Assurance Agent').count();

    console.log(`AI Agents Portfolio found: ${hasAIAgents > 0}`);
    console.log(`Quality Assurance Agent found: ${hasQualityAgent > 0}`);

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
}

checkStage2();