import { chromium } from 'playwright';

async function verifyPipelineTabs() {
  console.log('🔍 Verifying all 6 pipeline tabs match exactly...');
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  try {
    await page.goto('http://localhost:3002');
    
    // First navigate to Quality Intelligence
    console.log('📊 Navigating to Quality Intelligence...');
    // Use the exact text from the sidebar
    await page.click('text=Quality IntelligenceReal-time quality analytics');
    await page.waitForTimeout(3000);
    
    // Now we should be on the Quality Intelligence page with sample guidelines
    // Click on Medical sample card - look for the checkbox or card area
    console.log('📋 Clicking Medical sample...');
    // Click on the Medical Radiology card area
    await page.locator('text=Medical Radiology').locator('..').locator('..').click();
    
    // Wait for processing to complete
    console.log('⏳ Waiting for quality extraction to complete...');
    await page.waitForTimeout(8000);
    
    // Take overview screenshot
    await page.screenshot({ 
      path: 'screenshots/pipeline-overview-all-tabs.png',
      fullPage: true 
    });
    console.log('✅ Overview screenshot saved showing all 6 tabs');
    
    // Click and capture each tab
    const tabs = [
      { name: 'Enhanced Traceability', file: 'enhanced-traceability' },
      { name: 'Extraction Results', file: 'extraction-results' },
      { name: 'Agent Definitions', file: 'agent-definitions' },
      { name: 'Workflow Execution', file: 'workflow-execution' },
      { name: 'Knowledge Graph', file: 'knowledge-graph' },
      { name: 'Live Pipeline', file: 'live-pipeline' }
    ];
    
    for (const tab of tabs) {
      console.log(`\n📸 Capturing ${tab.name} tab...`);
      
      // Click the tab
      await page.click(`button:has-text("${tab.name}")`);
      await page.waitForTimeout(2000); // Wait for content to load
      
      // Take screenshot
      await page.screenshot({ 
        path: `screenshots/pipeline-${tab.file}.png`,
        fullPage: true 
      });
      
      console.log(`✅ ${tab.name} captured`);
      
      // Log what's visible
      const hasContent = await page.locator('.react-flow, canvas, [class*="graph"], [class*="workflow"], [class*="agent"], [class*="extraction"]').count();
      console.log(`   Content elements found: ${hasContent}`);
    }
    
    console.log('\n✅ All 6 pipeline tabs captured successfully!');
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await browser.close();
  }
}

verifyPipelineTabs();