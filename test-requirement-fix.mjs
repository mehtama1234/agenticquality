import { chromium } from 'playwright';

async function testRequirementFix() {
  console.log('🔍 Testing Requirement Text Fix');
  console.log('='.repeat(40));
  
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  try {
    // Navigate and process
    console.log('1️⃣ Navigating to Quality Intelligence...');
    await page.goto('http://localhost:3002');
    await page.click('text=Quality IntelligenceReal-time quality analytics');
    await page.waitForTimeout(3000);
    
    console.log('2️⃣ Clicking Medical sample...');
    await page.locator('text=Medical Radiology').locator('..').locator('..').click();
    await page.waitForTimeout(8000);
    
    // Check Enhanced Traceability first
    console.log('3️⃣ Testing Enhanced Traceability...');
    await page.click('button:has-text("Enhanced Traceability")');
    await page.waitForTimeout(2000);
    
    // Get extracted requirement text from left panel
    const extractionCards = await page.locator('[class*="card"]').count();
    console.log(`   Found ${extractionCards} extraction cards`);
    
    // Look for empty strings specifically
    const bodyText = await page.locator('body').innerText();
    const hasEmptyQuotes = bodyText.includes('""');
    console.log(`   Contains empty quotes: ${hasEmptyQuotes ? '❌' : '✅'}`);
    
    // Look for actual requirement text
    const hasRequirementText = bodyText.includes('Accuracy threshold') || 
                              bodyText.includes('compliance requirements') ||
                              bodyText.includes('workflow requirements');
    console.log(`   Has requirement text: ${hasRequirementText ? '✅' : '❌'}`);
    
    // Take screenshot
    await page.screenshot({ 
      path: 'screenshots/requirement-fix-traceability.png',
      fullPage: true 
    });
    
    // Test Extraction Results tab
    console.log('4️⃣ Testing Extraction Results...');
    await page.click('button:has-text("Extraction Results")');
    await page.waitForTimeout(2000);
    
    // Check requirement cards in this tab
    const requirementCards = await page.locator('text=/requirement|accuracy|compliance/i').count();
    console.log(`   Requirement text instances: ${requirementCards}`);
    
    // Take screenshot
    await page.screenshot({ 
      path: 'screenshots/requirement-fix-extraction.png',
      fullPage: true 
    });
    
    // Sample some visible text to check for empty strings
    const extractionText = await page.locator('body').innerText();
    const lines = extractionText.split('\n');
    const emptyLines = lines.filter(line => line.trim() === '""').length;
    const requirementLines = lines.filter(line => 
      line.includes('Accuracy') || 
      line.includes('compliance') || 
      line.includes('workflow') ||
      line.includes('Performance')
    ).length;
    
    console.log(`\n📊 Results:`);
    console.log(`   Empty quotes found: ${emptyLines}`);
    console.log(`   Requirement text lines: ${requirementLines}`);
    
    if (emptyLines === 0 && requirementLines > 0) {
      console.log('✅ FIX SUCCESSFUL: Requirements are showing proper text');
    } else if (emptyLines > 0) {
      console.log('❌ STILL BROKEN: Empty quotes still present');
    } else {
      console.log('⚠️  UNCLEAR: No empty quotes, but also no requirement text found');
    }

  } catch (error) {
    console.error('❌ Test Error:', error);
    
  } finally {
    console.log('\n🔚 Closing browser...');
    await browser.close();
  }
}

// Run the test
console.log('🚀 Starting Requirement Fix Test...\n');
testRequirementFix().catch(console.error);