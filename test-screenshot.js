import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  console.log('Taking screenshot of http://localhost:8765/...');
  
  try {
    await page.goto('http://localhost:8765/', { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
    
    // Wait for the app to load
    await page.waitForTimeout(3000);
    
    // Take screenshot
    await page.screenshot({ 
      path: 'app-screenshot-8765.png',
      fullPage: true 
    });
    
    console.log('Screenshot saved as app-screenshot-8765.png');
    
    // Check if Shadcn MCP Demo is visible
    const title = await page.title();
    console.log('Page title:', title);
    
    // Check for specific elements
    const hasShadcnDemo = await page.locator('text=/Shadcn MCP/i').count() > 0;
    console.log('Has Shadcn MCP text:', hasShadcnDemo);
    
    const hasNewBadge = await page.locator('text=/NEW/').count() > 0;
    console.log('Has NEW badge:', hasNewBadge);
    
    // Get page content for debugging
    const bodyText = await page.locator('body').innerText();
    console.log('\nPage content preview:', bodyText.substring(0, 500) + '...');
    
  } catch (error) {
    console.error('Error:', error.message);
    await page.screenshot({ path: 'error-screenshot-8765.png' });
  }
  
  await browser.close();
})();