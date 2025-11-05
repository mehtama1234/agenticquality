import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  // Set viewport size
  await page.setViewportSize({ width: 1280, height: 720 });
  
  try {
    // Navigate to the Agent Factory page
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
    
    // Wait a bit for the page to load
    await page.waitForTimeout(2000);
    
    // Click on Agent Factory in the sidebar
    console.log('Looking for Agent Factory button...');
    const agentFactoryButton = await page.locator('button:has-text("Agent Factory")').first();
    await agentFactoryButton.click();
    console.log('Clicked Agent Factory button');
    
    // Wait for navigation to complete
    await page.waitForTimeout(3000);
    
    // Take screenshot after clicking
    await page.screenshot({ path: 'after-agent-factory-click.png', fullPage: true });
    console.log('Screenshot after Agent Factory click saved');
    
    // Take screenshot of the agent creation page
    await page.screenshot({ path: 'agent-creation-page.png', fullPage: true });
    console.log('Screenshot 1: Agent Creation page saved as agent-creation-page.png');
    
    // Try to click the "Watch Live Development Story" button
    try {
      console.log('Looking for Watch Live Development Story button...');
      
      // Wait for the button to be visible and clickable
      await page.waitForSelector('button:has-text("Watch Live Development Story")', { timeout: 5000 });
      
      // Take screenshot before clicking
      await page.screenshot({ path: 'before-overlay-click.png', fullPage: true });
      console.log('Screenshot: Before overlay click saved as before-overlay-click.png');
      
      // Click the button
      await page.click('button:has-text("Watch Live Development Story")');
      console.log('Clicked Watch Live Development Story button');
      
      // Wait for the overlay to appear
      await page.waitForTimeout(2000);
      
      // Take screenshot of the live development overlay
      await page.screenshot({ path: 'live-development-overlay.png', fullPage: true });
      console.log('Screenshot: Live Development overlay saved as live-development-overlay.png');
      
      // Try to scroll down to see if menu is visible underneath
      await page.evaluate(() => window.scrollTo(0, 500));
      await page.waitForTimeout(1000);
      
      await page.screenshot({ path: 'overlay-scrolled.png', fullPage: true });
      console.log('Screenshot: Overlay scrolled view saved as overlay-scrolled.png');
      
    } catch (error) {
      console.log('Could not find Watch Live Development Story button:', error.message);
      
      // Take a screenshot anyway to see what's available
      await page.screenshot({ path: 'current-state.png', fullPage: true });
      console.log('Screenshot: Current state saved as current-state.png');
    }
    
  } catch (error) {
    console.error('Error:', error.message);
    
    // Take screenshot of error state
    await page.screenshot({ path: 'error-state.png', fullPage: true });
    console.log('Error screenshot saved as error-state.png');
  }
  
  await browser.close();
})();