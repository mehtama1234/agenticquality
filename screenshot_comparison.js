const { chromium } = require('playwright');

async function takeScreenshots() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    // Screenshot 1: Smart Progressive Interface (localhost:5174) - Navigate to Clean Pipeline Interface
    console.log('Taking screenshot of Clean Pipeline Interface from localhost:5174...');
    await page.goto('http://localhost:5174/', { waitUntil: 'networkidle' });

    // Try to navigate to Clean Pipeline Interface
    try {
      await page.click('text=Clean Pipeline Interface', { timeout: 5000 });
      await page.waitForTimeout(3000); // Wait for navigation and content load
    } catch (error) {
      console.log('Could not find Clean Pipeline Interface link, taking homepage screenshot');
    }

    await page.screenshot({
      path: 'clean_pipeline_from_5174.png',
      fullPage: true
    });
    console.log('Clean Pipeline Interface screenshot from 5174 saved');

    // Screenshot 2: Clean Pipeline Interface (localhost:3002)
    console.log('Taking screenshot of Clean Pipeline Interface at localhost:3002...');
    await page.goto('http://localhost:3002/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000); // Wait for any animations
    await page.screenshot({
      path: 'clean_pipeline_interface.png',
      fullPage: true
    });
    console.log('Clean Pipeline Interface screenshot saved');

  } catch (error) {
    console.error('Error taking screenshots:', error);
  } finally {
    await browser.close();
  }
}

takeScreenshots();