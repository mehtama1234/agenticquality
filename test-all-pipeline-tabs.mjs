import { chromium } from 'playwright';

async function testAllPipelineTabs() {
  console.log('🔍 Testing All Pipeline Tabs Comprehensively');
  console.log('='.repeat(60));
  
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  const testResults = {
    timestamp: new Date().toISOString(),
    tabs: {},
    overallScore: 0
  };

  try {
    // Navigate and setup
    console.log('\n📊 Setting up test environment...');
    await page.goto('http://localhost:3002');
    await page.click('text=Quality IntelligenceReal-time quality analytics');
    await page.waitForTimeout(3000);
    await page.locator('text=Medical Radiology').locator('..').locator('..').click();
    await page.waitForTimeout(8000);

    // Get all main pipeline tabs (first 6)
    const pipelineTabs = [
      { name: 'Enhanced Traceability', expectedFeatures: ['PDF viewer', 'extractions', 'page navigation'] },
      { name: 'Extraction Results', expectedFeatures: ['requirement cards', 'statistics', 'filters'] },
      { name: 'Agent Definitions', expectedFeatures: ['agent cards', 'capabilities', 'contracts'] },
      { name: 'Workflow Execution', expectedFeatures: ['flow diagram', 'nodes', 'connections'] },
      { name: 'Knowledge Graph', expectedFeatures: ['graph visualization', 'nodes', 'relationships'] },
      { name: 'Live Pipeline', expectedFeatures: ['pipeline builder', 'drag drop', 'real-time'] }
    ];

    // Test each pipeline tab
    for (const [index, tab] of pipelineTabs.entries()) {
      console.log(`\n${index + 1}️⃣ Testing ${tab.name}...`);
      
      testResults.tabs[tab.name] = {
        tested: true,
        features: {},
        score: 0,
        screenshots: []
      };

      try {
        // Click the tab
        await page.click(`button:has-text("${tab.name}")`);
        await page.waitForTimeout(3000);
        
        // Take screenshot
        const screenshotPath = `screenshots/pipeline-${tab.name.toLowerCase().replace(/\s+/g, '-')}.png`;
        await page.screenshot({ 
          path: screenshotPath,
          fullPage: true 
        });
        testResults.tabs[tab.name].screenshots.push(screenshotPath);
        console.log(`   📸 Screenshot: ${screenshotPath}`);

        // Test specific features for each tab
        switch(tab.name) {
          case 'Enhanced Traceability':
            const pdfPages = await page.locator('text=/Page [0-9]/').count();
            const extractionCards = await page.locator('[class*="card"]').count(); 
            const categoryBadges = await page.locator('text=/performance|quality|compliance/i').count();
            
            testResults.tabs[tab.name].features = {
              pdfPages: pdfPages > 0,
              extractionCards: extractionCards > 0,
              categoryBadges: categoryBadges > 0,
              zoomControls: await page.locator('text=/zoom|%/').count() > 0
            };
            break;

          case 'Extraction Results':
            const statisticCards = await page.locator('text=/total|extracted|explicit|inferred/i').count();
            const filterBadges = await page.locator('text=/all|explicit|inferred|assumed/i').count();
            const requirementItems = await page.locator('text=/requirement|quality|compliance/i').count();
            
            testResults.tabs[tab.name].features = {
              statisticCards: statisticCards > 3,
              filterBadges: filterBadges > 2, 
              requirementItems: requirementItems > 0,
              searchBox: await page.locator('input[placeholder*="search" i]').count() > 0
            };
            break;

          case 'Agent Definitions':
            const agentCards = await page.locator('text=/agent|capability|contract/i').count();
            const agentTypes = await page.locator('text=/vision|text|speech|safety/i').count();
            
            testResults.tabs[tab.name].features = {
              agentCards: agentCards > 0,
              agentTypes: agentTypes > 0,
              capabilities: await page.locator('text=/accuracy|speed|throughput/i').count() > 0
            };
            break;

          case 'Workflow Execution':
            const flowNodes = await page.locator('.react-flow').count();
            const workflowElements = await page.locator('text=/workflow|step|process/i').count();
            
            testResults.tabs[tab.name].features = {
              reactFlow: flowNodes > 0,
              workflowElements: workflowElements > 0,
              controls: await page.locator('text=/zoom|fit|center/i').count() > 0
            };
            break;

          case 'Knowledge Graph':
            const graphCanvas = await page.locator('canvas').count();
            const graphNodes = await page.locator('text=/node|relationship|entity/i').count();
            
            testResults.tabs[tab.name].features = {
              canvas: graphCanvas > 0,
              graphNodes: graphNodes > 0,
              interactions: await page.locator('text=/click|select|drag/i').count() > 0
            };
            break;

          case 'Live Pipeline':
            const pipelineBuilder = await page.locator('.react-flow').count();
            const liveElements = await page.locator('text=/live|real.?time|pipeline/i').count();
            
            testResults.tabs[tab.name].features = {
              pipelineBuilder: pipelineBuilder > 0,
              liveElements: liveElements > 0,
              interactive: await page.locator('text=/drag|drop|build/i').count() > 0
            };
            break;
        }

        // Calculate score for this tab
        const features = testResults.tabs[tab.name].features;
        const workingFeatures = Object.values(features).filter(Boolean).length;
        const totalFeatures = Object.keys(features).length;
        testResults.tabs[tab.name].score = Math.round((workingFeatures / totalFeatures) * 100);
        
        console.log(`   ⭐ Score: ${testResults.tabs[tab.name].score}%`);
        console.log(`   ✅ Features working: ${workingFeatures}/${totalFeatures}`);
        
        // Log feature details
        for (const [feature, working] of Object.entries(features)) {
          console.log(`      ${working ? '✅' : '❌'} ${feature}`);
        }

      } catch (error) {
        console.log(`   ❌ Error testing ${tab.name}: ${error.message}`);
        testResults.tabs[tab.name].error = error.message;
        testResults.tabs[tab.name].score = 0;
      }
    }

    // Calculate overall score
    const tabScores = Object.values(testResults.tabs).map(tab => tab.score || 0);
    testResults.overallScore = Math.round(tabScores.reduce((a, b) => a + b, 0) / tabScores.length);

    // Generate summary report
    console.log('\n' + '='.repeat(60));
    console.log('📊 COMPREHENSIVE TEST RESULTS');
    console.log('='.repeat(60));
    console.log(`Overall Score: ${testResults.overallScore}%`);
    console.log(`Timestamp: ${testResults.timestamp}`);
    
    console.log('\n📋 Individual Tab Scores:');
    for (const [tabName, tabData] of Object.entries(testResults.tabs)) {
      const status = tabData.score >= 75 ? '🟢' : tabData.score >= 50 ? '🟡' : '🔴';
      console.log(`  ${status} ${tabName}: ${tabData.score}%`);
    }

    // Save detailed results
    const fs = await import('fs');
    fs.writeFileSync(
      'test-results/pipeline-tabs-comprehensive-results.json',
      JSON.stringify(testResults, null, 2)
    );
    console.log('\n💾 Detailed results saved to test-results/pipeline-tabs-comprehensive-results.json');

    // Generate LLM validation prompt
    const llmPrompt = `
# Quality Intelligence Pipeline Tabs Assessment

## Test Results Summary
- **Overall Score**: ${testResults.overallScore}%
- **Date**: ${testResults.timestamp}
- **Tabs Tested**: 6 pipeline visualization tabs

## Individual Tab Performance:
${Object.entries(testResults.tabs).map(([name, data]) => 
  `- **${name}**: ${data.score}% (${Object.values(data.features || {}).filter(Boolean).length}/${Object.keys(data.features || {}).length} features working)`
).join('\n')}

## Assessment Criteria:
Each tab was tested for its core functionality:
1. **Enhanced Traceability**: PDF viewer, extractions, navigation
2. **Extraction Results**: Statistics, filters, requirement display  
3. **Agent Definitions**: Agent cards, capabilities, contracts
4. **Workflow Execution**: Flow diagrams, nodes, connections
5. **Knowledge Graph**: Graph visualization, nodes, relationships
6. **Live Pipeline**: Pipeline builder, drag-drop, real-time features

## Questions for LLM Judge:
1. Is an ${testResults.overallScore}% score acceptable for a production system?
2. Which tabs need immediate attention based on the scores?
3. Are the missing features critical for user experience?
4. What improvements would you prioritize?
5. How does this compare to enterprise-grade annotation tools?

Please provide a detailed quality assessment and recommendations.
`;

    fs.writeFileSync('test-results/pipeline-llm-validation-prompt.txt', llmPrompt);
    console.log('📝 LLM validation prompt saved to test-results/pipeline-llm-validation-prompt.txt');

  } catch (error) {
    console.error('❌ Test Suite Error:', error);
    testResults.error = error.message;
    
  } finally {
    console.log('\n🔚 Closing browser...');
    await browser.close();
  }

  return testResults;
}

// Run the comprehensive test
console.log('🚀 Starting Comprehensive Pipeline Tab Testing...\n');
testAllPipelineTabs()
  .then(results => {
    console.log(`\n✅ Testing completed with overall score: ${results.overallScore}%`);
    if (results.overallScore < 75) {
      console.log('⚠️  Some tabs need attention. Check detailed results for specifics.');
    }
  })
  .catch(error => {
    console.error('❌ Test suite failed:', error);
    process.exit(1);
  });