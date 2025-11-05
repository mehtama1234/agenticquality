import { chromium } from 'playwright';

async function navigateToQuality() {
  console.log('🔍 Navigating to Quality Intelligence...');
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  try {
    await page.goto('http://localhost:3002');
    await page.waitForTimeout(2000);
    
    // Try different selectors
    console.log('Looking for Quality Intelligence link...');
    
    // Method 1: Click on the sidebar link containing Quality Intelligence text
    try {
      await page.click('text=Quality IntelligenceReal-time quality analytics', { timeout: 5000 });
      console.log('✅ Clicked Quality Intelligence (method 1)');
    } catch (e) {
      console.log('Method 1 failed, trying method 2...');
      // Method 2: Click on any element containing Quality Intelligence
      try {
        await page.locator('a, button, div').filter({ hasText: /Quality Intelligence/i }).first().click({ timeout: 5000 });
        console.log('✅ Clicked Quality Intelligence (method 2)');
      } catch (e2) {
        console.log('Method 2 failed, trying method 3...');
        // Method 3: Click based on partial text
        await page.click('text=/Quality Intelligence/i');
        console.log('✅ Clicked Quality Intelligence (method 3)');
      }
    }
    
    await page.waitForTimeout(3000);
    
    // Take screenshot
    await page.screenshot({ 
      path: 'screenshots/quality-intelligence-main.png',
      fullPage: true 
    });
    console.log('✅ Quality Intelligence page screenshot saved');
    
    // Check if sample guidelines are visible
    const samples = await page.locator('text=/Medical Imaging|Financial Document|Customer Support/i').count();
    console.log(`Found ${samples} sample guidelines`);
    
    if (samples > 0) {
      console.log('✅ Sample guidelines are visible!');
      
      // Try to click Medical sample
      await page.click('text=/Medical Imaging Annotation Guidelines/i');
      await page.waitForTimeout(5000);
      
      // Take screenshot after clicking
      await page.screenshot({ 
        path: 'screenshots/after-medical-click.png',
        fullPage: true 
      });
      console.log('✅ Clicked Medical sample and took screenshot');
    }
    
  } catch (error) {
    console.error('Error:', error);
    // Take error screenshot
    await page.screenshot({ 
      path: 'screenshots/error-state.png',
      fullPage: true 
    });
  } finally {
    await browser.close();
  }
}

navigateToQuality();