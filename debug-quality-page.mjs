import { chromium } from 'playwright';

async function debugQualityPage() {
  console.log('🔍 Debugging Quality Intelligence page...');
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  try {
    await page.goto('http://localhost:3002');
    
    // Navigate to Quality Intelligence
    console.log('📊 Navigating to Quality Intelligence...');
    await page.click('text=Quality Intelligence');
    await page.waitForTimeout(3000);
    
    // Take screenshot
    await page.screenshot({ 
      path: 'screenshots/quality-intelligence-page.png',
      fullPage: true 
    });
    console.log('✅ Quality Intelligence page screenshot saved');
    
    // Log all clickable elements
    const buttons = await page.locator('button').allTextContents();
    console.log('Buttons found:', buttons);
    
    // Look for sample cards
    const cards = await page.locator('[class*="card"]').count();
    console.log('Cards found:', cards);
    
    // Look for any text containing "Medical"
    const medicalElements = await page.locator('text=/medical/i').count();
    console.log('Medical elements found:', medicalElements);
    
    // Get all visible text
    const allText = await page.locator('body').innerText();
    if (allText.includes('Medical')) {
      console.log('✅ Found "Medical" in page text');
      // Find the exact text
      const lines = allText.split('\n');
      const medicalLines = lines.filter(line => line.toLowerCase().includes('medical'));
      console.log('Medical-related lines:', medicalLines);
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
}

debugQualityPage();