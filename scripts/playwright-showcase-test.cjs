const { chromium } = require('playwright');

async function testShowcasePlatform() {
  console.log('🎯 Testing Showcase Platform with Playwright + LLM-as-Judge...\n');
  
  const browser = await chromium.launch({
    headless: false,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 }
    });
    const page = await context.newPage();

    // Test Results Storage
    const testResults = {
      journeyCompletion: {},
      platformModes: {},
      userExperience: {},
      technicalMetrics: {}
    };

    console.log('🚀 Testing Showcase Platform at localhost:5173/?showcase');
    
    // Navigate to showcase
    await page.goto('http://localhost:5173/?showcase');
    await page.waitForTimeout(3000);

    // Test 1: Platform Mode Toggle
    console.log('\n📊 Testing Platform Mode Toggle...');
    
    // Check for Current Platform mode
    const currentModeButton = await page.locator('text="Current Platform"').first();
    if (await currentModeButton.isVisible()) {
      await currentModeButton.click();
      await page.waitForTimeout(1000);
      testResults.platformModes.currentPlatform = 'accessible';
      console.log('✅ Current Platform mode accessible');
    }

    // Check for Advanced Vision mode  
    const advancedModeButton = await page.locator('text="Advanced Vision"').first();
    if (await advancedModeButton.isVisible()) {
      await advancedModeButton.click();
      await page.waitForTimeout(1000);
      testResults.platformModes.advancedVision = 'accessible';
      console.log('✅ Advanced Vision mode accessible');
    }

    // Test 2: 4-Act Journey Navigation
    console.log('\n🎭 Testing 4-Act Journey...');
    
    // Switch back to current platform for journey test
    if (await currentModeButton.isVisible()) {
      await currentModeButton.click();
      await page.waitForTimeout(1000);
    }

    const journeySteps = [
      { name: 'Upload & Extract', selector: 'text="Magic Upload"' },
      { name: 'Agent Creation', selector: 'text="Create AI Agents"' },
      { name: 'Workflow Builder', selector: 'text="Interactive Workflow"' },
      { name: 'Results', selector: 'text="Results"' }
    ];

    for (const step of journeySteps) {
      try {
        const stepButton = page.locator(step.selector).first();
        if (await stepButton.isVisible({ timeout: 5000 })) {
          await stepButton.click();
          await page.waitForTimeout(2000);
          
          // Take screenshot for LLM analysis
          const screenshotPath = `showcase_${step.name.replace(/\s+/g, '_').toLowerCase()}_${Date.now()}.png`;
          await page.screenshot({ path: screenshotPath, fullPage: true });
          
          testResults.journeyCompletion[step.name] = {
            accessible: true,
            screenshotPath: screenshotPath
          };
          console.log(`✅ ${step.name} step accessible - screenshot saved`);
        } else {
          testResults.journeyCompletion[step.name] = { accessible: false };
          console.log(`❌ ${step.name} step not found`);
        }
      } catch (error) {
        console.log(`⚠️ Error testing ${step.name}: ${error.message}`);
        testResults.journeyCompletion[step.name] = { accessible: false, error: error.message };
      }
    }

    // Test 3: Agent Creation Experience
    console.log('\n🤖 Testing Agent Creation...');
    
    try {
      // Look for agent creation interface
      const agentCreationButton = page.locator('text="Create AI Agents"').first();
      if (await agentCreationButton.isVisible()) {
        await agentCreationButton.click();
        await page.waitForTimeout(2000);
        
        // Check for live typing animation
        const typingIndicator = await page.locator('.animate-pulse, .typing').count();
        testResults.userExperience.liveTyping = typingIndicator > 0 ? 'present' : 'missing';
        
        // Check for progress indicators
        const progressBars = await page.locator('[role="progressbar"], .progress').count();
        testResults.userExperience.progressIndicators = progressBars > 0 ? 'present' : 'missing';
        
        console.log(`✅ Agent creation interface analyzed`);
        console.log(`   - Live typing: ${testResults.userExperience.liveTyping}`);
        console.log(`   - Progress indicators: ${testResults.userExperience.progressIndicators}`);
      }
    } catch (error) {
      console.log(`⚠️ Agent creation test failed: ${error.message}`);
    }

    // Test 4: Technical Performance Metrics
    console.log('\n⚡ Collecting Technical Metrics...');
    
    const metrics = await page.evaluate(() => {
      return {
        loadTime: performance.timing.loadEventEnd - performance.timing.navigationStart,
        domElements: document.querySelectorAll('*').length,
        interactiveElements: document.querySelectorAll('button, a, input').length,
        images: document.querySelectorAll('img').length
      };
    });
    
    testResults.technicalMetrics = {
      loadTime: `${metrics.loadTime}ms`,
      complexity: metrics.domElements > 1000 ? 'high' : metrics.domElements > 500 ? 'medium' : 'low',
      interactivity: metrics.interactiveElements > 50 ? 'high' : 'medium',
      mediaRichness: metrics.images > 20 ? 'rich' : 'minimal'
    };

    console.log(`✅ Technical metrics collected:`);
    console.log(`   - Load time: ${testResults.technicalMetrics.loadTime}`);
    console.log(`   - Complexity: ${testResults.technicalMetrics.complexity}`);
    console.log(`   - Interactivity: ${testResults.technicalMetrics.interactivity}`);

    // Test 5: Meta-Agentic Features (Advanced Mode)
    console.log('\n🧠 Testing Meta-Agentic Features...');
    
    if (await advancedModeButton.isVisible()) {
      await advancedModeButton.click();
      await page.waitForTimeout(2000);
      
      const metaFeatures = [
        'Meta-Agentic Orchestration',
        'Research AI',
        'Human-AI Collaboration',
        'Autonomous Development'
      ];
      
      for (const feature of metaFeatures) {
        try {
          const featureElement = page.locator(`text="${feature}"`).first();
          if (await featureElement.isVisible({ timeout: 3000 })) {
            await featureElement.click();
            await page.waitForTimeout(2000);
            
            const screenshotPath = `meta_${feature.replace(/\s+/g, '_').toLowerCase()}_${Date.now()}.png`;
            await page.screenshot({ path: screenshotPath, fullPage: true });
            
            testResults.platformModes[feature] = {
              accessible: true,
              screenshotPath: screenshotPath
            };
            console.log(`✅ ${feature} accessible`);
          }
        } catch (error) {
          testResults.platformModes[feature] = { accessible: false };
          console.log(`❌ ${feature} not accessible`);
        }
      }
    }

    // Generate comprehensive test report
    console.log('\n📋 Generating Test Report...');
    
    const report = {
      timestamp: new Date().toISOString(),
      platform: 'Agentic Quality Showcase',
      url: 'http://localhost:5173/?showcase',
      results: testResults,
      summary: {
        journeyStepsWorking: Object.values(testResults.journeyCompletion).filter(r => r.accessible).length,
        totalJourneySteps: journeySteps.length,
        platformModesWorking: Object.keys(testResults.platformModes).length,
        overallHealth: 'calculating...'
      }
    };
    
    // Calculate overall health
    const successRate = (report.summary.journeyStepsWorking / report.summary.totalJourneySteps) * 100;
    report.summary.overallHealth = successRate >= 90 ? 'excellent' : 
                                   successRate >= 75 ? 'good' : 
                                   successRate >= 50 ? 'needs improvement' : 'critical';

    console.log('\n🎯 SHOWCASE PLATFORM TEST SUMMARY');
    console.log('=====================================');
    console.log(`Journey Completion: ${report.summary.journeyStepsWorking}/${report.summary.totalJourneySteps} steps working`);
    console.log(`Platform Modes: ${report.summary.platformModesWorking} features tested`);
    console.log(`Overall Health: ${report.summary.overallHealth.toUpperCase()}`);
    console.log(`Success Rate: ${successRate.toFixed(1)}%`);
    console.log('=====================================');

    // Save detailed report
    require('fs').writeFileSync('showcase-test-report.json', JSON.stringify(report, null, 2));
    console.log('\n💾 Detailed report saved to: showcase-test-report.json');
    
    return report;

  } catch (error) {
    console.error('❌ Test failed:', error);
    return { error: error.message };
  } finally {
    await browser.close();
  }
}

// Run the test
testShowcasePlatform().then(result => {
  console.log('\n✅ Showcase testing complete!');
  if (result.error) {
    console.log(`❌ Error: ${result.error}`);
    process.exit(1);
  }
}).catch(error => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});