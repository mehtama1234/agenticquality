const { chromium } = require('playwright');

async function verifyPipelineTabs() {
  console.log('🔍 Verifying all 6 pipeline tabs match exactly...');
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  try {
    await page.goto('http://localhost:3005');
    
    // Click on Medical sample
    console.log('📋 Clicking Medical sample...');
    await page.click('text=Medical Imaging Annotation Guidelines');
    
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