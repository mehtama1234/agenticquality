import { chromium } from 'playwright';
import fs from 'fs';

async function captureNavigationScreenshot() {
  console.log('Starting Playwright navigation screenshot test...');
  
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  try {
    // Navigate to the app
    console.log('Navigating to localhost:5173...');
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
    
    // Wait for navigation to load
    await page.waitForSelector('[data-testid="navigation"], .navigation, nav, aside', { timeout: 10000 }).catch(() => {
      console.log('Navigation selector not found, proceeding with general wait...');
    });
    
    // Wait a bit more for any dynamic content
    await page.waitForTimeout(2000);
    
    // Take full page screenshot
    console.log('Taking full page screenshot...');
    await page.screenshot({ 
      path: 'navigation-full-page.png', 
      fullPage: true 
    });
    
    // Try to take a focused screenshot of just the navigation area
    try {
      const navigationElement = await page.locator('aside, nav, [class*="sidebar"], [class*="navigation"]').first();
      if (await navigationElement.count() > 0) {
        console.log('Taking focused navigation screenshot...');
        await navigationElement.screenshot({ path: 'navigation-sidebar-only.png' });
      }
    } catch (e) {
      console.log('Could not capture focused navigation:', e.message);
    }
    
    // Get all text content from potential navigation elements
    const navigationTexts = await page.evaluate(() => {
      const selectors = [
        'aside', 'nav', '[class*="sidebar"]', '[class*="navigation"]',
        '[role="navigation"]', '.nav', '#nav', '#sidebar'
      ];
      
      const results = [];
      for (const selector of selectors) {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el, index) => {
          if (el.textContent && el.textContent.trim()) {
            results.push({
              selector: `${selector}[${index}]`,
              text: el.textContent.trim(),
              innerHTML: el.innerHTML.substring(0, 500) + '...'
            });
          }
        });
      }
      return results;
    });
    
    console.log('Navigation content found:');
    navigationTexts.forEach((nav, index) => {
      console.log(`\n--- Navigation Element ${index + 1} ---`);
      console.log('Selector:', nav.selector);
      console.log('Text Content:', nav.text.substring(0, 200) + '...');
    });
    
    // Look specifically for menu items containing "Guidelines" or "Quality"
    const menuItems = await page.evaluate(() => {
      const allElements = document.querySelectorAll('*');
      const matchingElements = [];
      
      for (const el of allElements) {
        const text = el.textContent || '';
        if (text.includes('Guidelines') || text.includes('Quality Intelligence') || text.includes('Quality')) {
          matchingElements.push({
            tagName: el.tagName,
            className: el.className,
            textContent: text.trim(),
            outerHTML: el.outerHTML.substring(0, 200) + '...'
          });
        }
      }
      return matchingElements;
    });
    
    console.log('\n--- Menu Items with Guidelines/Quality ---');
    menuItems.forEach((item, index) => {
      console.log(`${index + 1}. ${item.tagName}.${item.className}: "${item.textContent}"`);
    });
    
    console.log('\nScreenshots saved: navigation-full-page.png and navigation-sidebar-only.png');
    
  } catch (error) {
    console.error('Error during screenshot capture:', error);
  } finally {
    await browser.close();
  }
}

captureNavigationScreenshot().catch(console.error);