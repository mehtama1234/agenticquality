import { chromium } from 'playwright';

async function debugPage() {
  console.log('📸 Taking screenshot to debug...');
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  try {
    await page.goto('http://localhost:3002');
    await page.waitForTimeout(2000);
    
    // Take screenshot
    await page.screenshot({ 
      path: 'screenshots/debug-current-page.png',
      fullPage: true 
    });
    console.log('✅ Debug screenshot saved');
    
    // Log page title
    const title = await page.title();
    console.log('Page title:', title);
    
    // Look for any sample guidelines
    const samples = await page.locator('button, a, div').filter({ hasText: /sample|guideline|medical|financial/i }).count();
    console.log('Found sample elements:', samples);
    
    // Look for quality intelligence link
    const qualityLink = await page.locator('text=/quality/i').count();
    console.log('Found quality elements:', qualityLink);
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
}

debugPage();