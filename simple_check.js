const { chromium } = require('playwright');

async function simpleCheck() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    console.log('Navigating to Clean Pipeline Interface...');
    await page.goto('http://localhost:5174/', { waitUntil: 'networkidle' });

    // Click on Clean Pipeline Interface
    try {
      await page.click('text=Clean Pipeline Interface', { timeout: 5000 });
      await page.waitForTimeout(3000);
    } catch (error) {
      console.log('Could not find Clean Pipeline Interface link');
    }

    // Take screenshot
    await page.screenshot({
      path: 'current_clean_pipeline.png',
      fullPage: true
    });
    console.log('Current Clean Pipeline Interface screenshot saved');

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
}

simpleCheck();