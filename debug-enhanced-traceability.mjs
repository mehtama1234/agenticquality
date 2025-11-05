import { chromium } from 'playwright';

async function debugEnhancedTraceability() {
  console.log('🔍 Debugging Enhanced Traceability Component');
  console.log('='.repeat(50));
  
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  try {
    // Navigate to Quality Intelligence
    console.log('1️⃣ Navigating to Quality Intelligence...');
    await page.goto('http://localhost:3002');
    await page.click('text=Quality IntelligenceReal-time quality analytics');
    await page.waitForTimeout(3000);

    // Click Medical sample
    console.log('2️⃣ Clicking Medical Radiology sample...');
    await page.locator('text=Medical Radiology').locator('..').locator('..').click();
    
    // Wait for processing
    console.log('3️⃣ Waiting for extraction to complete...');
    await page.waitForTimeout(8000);
    
    // Take screenshot of all tabs visible
    console.log('4️⃣ Taking screenshot of tabs...');
    await page.screenshot({ 
      path: 'screenshots/debug-all-tabs.png',
      fullPage: true 
    });
    
    // Check which tab is active by default (get all active tabs)
    const activeTabs = await page.locator('[role="tablist"] button[data-state="active"]').allInnerTexts();
    console.log(`5️⃣ Active tabs by default:`, activeTabs);
    
    // Count total tabs
    const totalTabs = await page.locator('[role="tablist"] button').count();
    console.log(`6️⃣ Total tabs found: ${totalTabs}`);
    
    // Get all tab names
    const tabNames = await page.locator('[role="tablist"] button').allInnerTexts();
    console.log('7️⃣ All tab names:', tabNames);
    
    // Specifically click Enhanced Traceability tab
    console.log('8️⃣ Clicking Enhanced Traceability tab...');
    await page.click('button:has-text("Enhanced Traceability")');
    await page.waitForTimeout(3000);
    
    // Take screenshot of Enhanced Traceability
    await page.screenshot({ 
      path: 'screenshots/debug-enhanced-traceability.png',
      fullPage: true 
    });
    
    // Check what content is visible
    console.log('9️⃣ Analyzing Enhanced Traceability content...');
    
    // Look for PDF viewer elements
    const pdfViewer = await page.locator('text=/Page.*of/i').count();
    console.log(`   PDF viewer elements: ${pdfViewer}`);
    
    // Look for extraction cards on left side
    const extractionCards = await page.locator('[class*="card"]').count();
    console.log(`   Extraction cards: ${extractionCards}`);
    
    // Look for zoom controls
    const zoomControls = await page.locator('text=/zoom/i').count();
    console.log(`   Zoom controls: ${zoomControls}`);
    
    // Look for category badges
    const categoryBadges = await page.locator('text=/quality requirements|workflow steps|compliance/i').count();
    console.log(`   Category badges: ${categoryBadges}`);
    
    // Check for the specific enhanced traceability elements
    const traceabilityElements = await page.locator('text=/traceability/i').count();
    console.log(`   Traceability elements: ${traceabilityElements}`);
    
    // Look for page navigation
    const pageNav = await page.locator('text=/Page [0-9]/').count();
    console.log(`   Page navigation: ${pageNav}`);
    
    // Get a sample of the visible text to analyze
    const bodyText = await page.locator('body').innerText();
    const hasEnhancedFeatures = bodyText.includes('HEALTHCARE ANNOTATION GUIDELINES') || 
                               bodyText.includes('Quality-First Processing');
    console.log(`   Has enhanced features: ${hasEnhancedFeatures}`);
    
    // Check if it's the simple view or enhanced view
    if (pdfViewer > 0 && pageNav > 0) {
      console.log('✅ ENHANCED TRACEABILITY: PDF viewer with page navigation detected');
    } else if (bodyText.includes('Total Extractions')) {
      console.log('⚠️ SIMPLE VIEW: Basic extraction list detected');
    } else {
      console.log('❓ UNKNOWN: Could not determine view type');
    }
    
  } catch (error) {
    console.error('❌ Debug Error:', error);
    
    // Take error screenshot
    await page.screenshot({ 
      path: 'screenshots/debug-error.png',
      fullPage: true 
    });
    
  } finally {
    console.log('🔚 Closing browser...');
    await browser.close();
  }
}

// Run the debug
console.log('🚀 Starting Enhanced Traceability Debug...\n');
debugEnhancedTraceability().catch(console.error);