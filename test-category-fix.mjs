import { chromium } from 'playwright';

async function testCategoryFix() {
  console.log('🔍 Testing Category Badge Fix');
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
    
    // Test Enhanced Traceability
    console.log('3️⃣ Testing Enhanced Traceability categories...');
    await page.click('button:has-text("Enhanced Traceability")');
    await page.waitForTimeout(2000);
    
    // Look for category badges in the left panel
    const categoryBadges = await page.locator('text=/Quality Requirements|Compliance|Workflow Steps|Performance/i').count();
    console.log(`   Category badges found: ${categoryBadges}`);
    
    // Look for specific category names
    const qualityReqBadges = await page.locator('text="Quality Requirements"').count();
    const complianceBadges = await page.locator('text="Compliance"').count();  
    const workflowBadges = await page.locator('text="Workflow Steps"').count();
    const performanceBadges = await page.locator('text="Performance Metrics"').count();
    
    console.log(`   Quality Requirements badges: ${qualityReqBadges}`);
    console.log(`   Compliance badges: ${complianceBadges}`);
    console.log(`   Workflow Steps badges: ${workflowBadges}`);
    console.log(`   Performance Metrics badges: ${performanceBadges}`);
    
    // Take screenshot
    await page.screenshot({ 
      path: 'screenshots/category-fix-test.png',
      fullPage: true 
    });
    
    // Check the text content to see if categories are visible
    const pageText = await page.locator('body').innerText();
    
    // Count occurrences of each requirement with its category
    const hasAccuracyWithCategory = pageText.includes('Quality Requirements') && pageText.includes('Accuracy threshold');
    const hasComplianceWithCategory = pageText.includes('Compliance') && pageText.includes('compliance requirements');
    const hasWorkflowWithCategory = pageText.includes('Workflow Steps') && pageText.includes('workflow requirements');
    const hasPerformanceWithCategory = pageText.includes('Performance') && pageText.includes('timing requirements');
    
    console.log('\n📊 Category-Requirement Pairing:');
    console.log(`   Accuracy + Quality Requirements: ${hasAccuracyWithCategory ? '✅' : '❌'}`);
    console.log(`   Compliance + Compliance: ${hasComplianceWithCategory ? '✅' : '❌'}`);
    console.log(`   Workflow + Workflow Steps: ${hasWorkflowWithCategory ? '✅' : '❌'}`);
    console.log(`   Performance + Performance: ${hasPerformanceWithCategory ? '✅' : '❌'}`);
    
    const totalCategoriesWorking = [hasAccuracyWithCategory, hasComplianceWithCategory, hasWorkflowWithCategory, hasPerformanceWithCategory].filter(Boolean).length;
    
    console.log(`\n🎯 Overall Result:`);
    if (totalCategoriesWorking === 4) {
      console.log('✅ ALL CATEGORIES FIXED: All requirements show proper category badges');
    } else if (totalCategoriesWorking > 0) {
      console.log(`⚠️  PARTIAL FIX: ${totalCategoriesWorking}/4 categories working`);
    } else {
      console.log('❌ STILL BROKEN: No category badges visible');
    }

  } catch (error) {
    console.error('❌ Test Error:', error);
    
  } finally {
    console.log('\n🔚 Closing browser...');
    await browser.close();
  }
}

// Run the test
console.log('🚀 Starting Category Fix Test...\n');
testCategoryFix().catch(console.error);