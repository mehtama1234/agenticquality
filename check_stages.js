const { chromium } = require('playwright');

async function checkStages() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    // Navigate to Clean Pipeline Interface
    console.log('Navigating to Clean Pipeline Interface...');
    await page.goto('http://localhost:5174/', { waitUntil: 'networkidle' });

    // Click on Clean Pipeline Interface
    try {
      await page.click('text=Clean Pipeline Interface', { timeout: 5000 });
      await page.waitForTimeout(2000);
    } catch (error) {
      console.log('Could not find Clean Pipeline Interface link');
      await browser.close();
      return;
    }

    // Check Stage 2 (Work Tasks Identification)
    console.log('Checking Stage 2...');
    try {
      // Look for Stage 2 button and click it
      await page.click('text=Stage 2', { timeout: 3000 });
      await page.waitForTimeout(2000);

      // Take screenshot of Stage 2
      await page.screenshot({
        path: 'stage2_ai_agents.png',
        fullPage: true
      });
      console.log('Stage 2 screenshot saved');
    } catch (error) {
      console.log('Could not navigate to Stage 2:', error.message);
    }

    // Check Stage 4 (Step-by-Step Process)
    console.log('Checking Stage 4...');
    try {
      await page.click('text=Stage 4', { timeout: 3000 });
      await page.waitForTimeout(2000);

      await page.screenshot({
        path: 'stage4_workflow.png',
        fullPage: true
      });
      console.log('Stage 4 screenshot saved');
    } catch (error) {
      console.log('Could not navigate to Stage 4:', error.message);
    }

    // Check Stage 5 (Team Roles and Skills)
    console.log('Checking Stage 5...');
    try {
      await page.click('text=Stage 5', { timeout: 3000 });
      await page.waitForTimeout(2000);

      await page.screenshot({
        path: 'stage5_team.png',
        fullPage: true
      });
      console.log('Stage 5 screenshot saved');
    } catch (error) {
      console.log('Could not navigate to Stage 5:', error.message);
    }

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
}

checkStages();