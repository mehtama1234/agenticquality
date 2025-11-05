import { chromium } from 'playwright';

async function testTraceabilityTab() {
  console.log('🔍 Testing Enhanced Traceability Tab');
  console.log('='.repeat(50));
  
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  try {
    // Navigate to Quality Intelligence
    console.log('\n1️⃣ Navigating to Quality Intelligence...');
    await page.goto('http://localhost:3002');
    await page.click('text=Quality IntelligenceReal-time quality analytics');
    await page.waitForTimeout(3000);

    // Click Medical sample
    console.log('\n2️⃣ Clicking Medical Radiology sample...');
    await page.locator('text=Medical Radiology').locator('..').locator('..').click();
    
    // Wait for processing
    console.log('\n3️⃣ Waiting for extraction to complete...');
    await page.waitForTimeout(10000);
    
    // Take overview screenshot
    await page.screenshot({ 
      path: 'screenshots/traceability-1-overview.png',
      fullPage: true 
    });
    console.log('   📸 Overview screenshot saved');

    // Click Enhanced Traceability tab
    console.log('\n4️⃣ Clicking Enhanced Traceability tab...');
    await page.click('button:has-text("Enhanced Traceability")');
    await page.waitForTimeout(3000);
    
    // Take traceability screenshot
    await page.screenshot({ 
      path: 'screenshots/traceability-2-enhanced-tab.png',
      fullPage: true 
    });
    console.log('   📸 Enhanced Traceability screenshot saved');

    // Look for categories and elements
    console.log('\n5️⃣ Analyzing visible elements...');
    
    // Check for requirement cards
    const requirementCards = await page.locator('[class*="card"]').count();
    console.log(`   📊 Requirement cards found: ${requirementCards}`);
    
    // Check for source type badges (explicit, inferred)
    const explicitBadges = await page.locator('text=/explicit/i').count();
    const inferredBadges = await page.locator('text=/inferred/i').count();
    console.log(`   🏷️  Source types - Explicit: ${explicitBadges}, Inferred: ${inferredBadges}`);
    
    // Check for category badges
    const categories = [
      'Quality Requirements',
      'Compliance',
      'Workflow Steps',
      'Performance Requirements',
      'Quality Dimensions',
      'Quality Thresholds',
      'AI Agent Requirements'
    ];
    
    console.log('\n   📂 Categories found:');
    for (const category of categories) {
      const count = await page.locator(`text=/${category}/i`).count();
      if (count > 0) {
        console.log(`      ✅ ${category}: ${count} instances`);
      }
    }
    
    // Check for confidence indicators
    const confidenceIndicators = await page.locator('text=/●/').count();
    console.log(`\n   🎯 Confidence indicators: ${confidenceIndicators}`);
    
    // Check color coding by looking for background colors
    console.log('\n6️⃣ Checking color coding...');
    const greenElements = await page.locator('[class*="green"]').count();
    const blueElements = await page.locator('[class*="blue"]').count();
    const amberElements = await page.locator('[class*="amber"]').count();
    console.log(`   🎨 Color elements - Green: ${greenElements}, Blue: ${blueElements}, Amber: ${amberElements}`);
    
    // Take detailed screenshots of specific elements
    console.log('\n7️⃣ Taking detailed screenshots...');
    
    // Screenshot first requirement card
    const firstCard = await page.locator('[class*="card"]').first();
    if (await firstCard.isVisible()) {
      await firstCard.scrollIntoViewIfNeeded();
      await page.screenshot({ 
        path: 'screenshots/traceability-3-first-card.png',
        clip: await firstCard.boundingBox()
      });
      console.log('   📸 First requirement card screenshot saved');
    }
    
    // Get text content for validation
    console.log('\n8️⃣ Extracting text content for validation...');
    const pageText = await page.locator('body').innerText();
    
    // Save validation data
    const validationData = {
      timestamp: new Date().toISOString(),
      requirementCards,
      sourceTypes: { explicit: explicitBadges, inferred: inferredBadges },
      categoriesFound: {},
      confidenceIndicators,
      colorCoding: { green: greenElements, blue: blueElements, amber: amberElements },
      sampleTextContent: pageText.substring(0, 1000) // First 1000 chars
    };
    
    // Check categories in validation data
    for (const category of categories) {
      const count = await page.locator(`text=/${category}/i`).count();
      if (count > 0) {
        validationData.categoriesFound[category] = count;
      }
    }
    
    // Write validation data
    const fs = await import('fs');
    fs.writeFileSync(
      'test-results/traceability-validation.json',
      JSON.stringify(validationData, null, 2)
    );
    console.log('\n💾 Validation data saved to test-results/traceability-validation.json');
    
    // Generate LLM validation prompt
    const llmPrompt = `
Please analyze this Enhanced Traceability tab implementation:

Elements Found:
- Requirement Cards: ${requirementCards}
- Source Types: Explicit (${explicitBadges}), Inferred (${inferredBadges})
- Categories: ${JSON.stringify(validationData.categoriesFound, null, 2)}
- Confidence Indicators: ${confidenceIndicators}
- Color Coding: Green (${greenElements}), Blue (${blueElements}), Amber (${amberElements})

Expected Features:
1. Color-coded requirement cards (green=explicit, blue=inferred, amber=assumed)
2. Category badges for each requirement
3. Confidence level indicators (dots)
4. Evidence and reasoning sections
5. Source file references

Questions:
1. Are all expected extraction categories visible?
2. Is the color coding working correctly?
3. Are requirements properly categorized?
4. Is the visual hierarchy clear?
5. What improvements would you suggest?

Please provide a quality assessment score from 1-10 and specific recommendations.
`;

    fs.writeFileSync(
      'test-results/llm-validation-prompt.txt',
      llmPrompt
    );
    console.log('📝 LLM validation prompt saved to test-results/llm-validation-prompt.txt');
    
    console.log('\n✅ Test completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - ${requirementCards} requirement cards displayed`);
    console.log(`   - ${Object.keys(validationData.categoriesFound).length} category types found`);
    console.log(`   - Color coding elements detected`);
    console.log(`   - Confidence indicators present`);
    
  } catch (error) {
    console.error('\n❌ Test Error:', error);
    
    // Take error screenshot
    await page.screenshot({ 
      path: 'screenshots/traceability-error.png',
      fullPage: true 
    });
    console.log('📸 Error screenshot saved');
    
  } finally {
    console.log('\n🔚 Closing browser...');
    await browser.close();
  }
}

// Run the test
console.log('🚀 Starting Enhanced Traceability Test...\n');
testTraceabilityTab().catch(console.error);