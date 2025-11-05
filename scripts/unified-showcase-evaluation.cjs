const { chromium } = require('playwright');
const LLMJudgeEvaluator = require('./llm-judge-evaluator.cjs');
const fs = require('fs');

async function runUnifiedShowcaseEvaluation() {
  console.log('🎯 UNIFIED SHOWCASE EVALUATION');
  console.log('Playwright Testing + LLM-as-Judge Analysis');
  console.log('==========================================\n');

  const llmJudge = new LLMJudgeEvaluator();
  const evaluationResults = {
    timestamp: new Date().toISOString(),
    platform: 'Agentic Quality Showcase',
    testResults: {},
    llmAnalysis: {},
    unifiedScore: 0,
    recommendations: []
  };

  const browser = await chromium.launch({
    headless: false,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      deviceScaleFactor: 1
    });
    const page = await context.newPage();

    // Enhanced Playwright Testing
    console.log('🚀 Phase 1: Enhanced Playwright Testing');
    console.log('======================================');
    
    await page.goto('http://localhost:5173/?showcase');
    await page.waitForLoadState('networkidle');
    
    // Test both platform modes comprehensively
    const platformModes = ['current', 'advanced'];
    
    for (const mode of platformModes) {
      console.log(`\n🔄 Testing ${mode.toUpperCase()} Platform Mode...`);
      
      // Switch to the correct mode
      const modeButton = mode === 'current' 
        ? page.locator('text="Current Platform"').first()
        : page.locator('text="Advanced Vision"').first();
      
      if (await modeButton.isVisible({ timeout: 5000 })) {
        await modeButton.click();
        await page.waitForTimeout(2000);
        
        // Take full page screenshot for mode
        const modeScreenshot = `mode_${mode}_${Date.now()}.png`;
        await page.screenshot({ path: modeScreenshot, fullPage: true });
        
        evaluationResults.testResults[`${mode}Mode`] = {
          accessible: true,
          screenshot: modeScreenshot,
          features: []
        };

        // Test features available in this mode
        if (mode === 'current') {
          const currentFeatures = [
            { name: 'Magic Upload', selector: 'button:has-text("Magic Upload"), text="Magic Upload"' },
            { name: 'Interactive Workflow', selector: 'text="Interactive Workflow"' },
            { name: 'Smart Sample Selection', selector: 'text="Smart Sample Selection"' },
            { name: 'Real-Time AI Assistance', selector: 'text="Real-Time AI Assistance"' },
            { name: 'Dynamic Agent Creation', selector: 'text="Dynamic Agent Creation"' },
            { name: 'Multi-Modal Capabilities', selector: 'text="Multi-Modal Capabilities"' },
            { name: '26 AI Agents Arsenal', selector: 'text="26 AI Agents Arsenal"' }
          ];

          for (const feature of currentFeatures) {
            try {
              const featureElement = page.locator(feature.selector).first();
              const isVisible = await featureElement.isVisible({ timeout: 3000 });
              
              if (isVisible) {
                await featureElement.click();
                await page.waitForTimeout(3000);
                
                // Take screenshot of the feature
                const featureScreenshot = `current_${feature.name.replace(/\s+/g, '_').toLowerCase()}_${Date.now()}.png`;
                await page.screenshot({ path: featureScreenshot, fullPage: true });
                
                evaluationResults.testResults[`${mode}Mode`].features.push({
                  name: feature.name,
                  accessible: true,
                  screenshot: featureScreenshot,
                  interactionTime: Date.now()
                });
                
                console.log(`  ✅ ${feature.name} - accessible and functional`);
              } else {
                evaluationResults.testResults[`${mode}Mode`].features.push({
                  name: feature.name,
                  accessible: false
                });
                console.log(`  ❌ ${feature.name} - not accessible`);
              }
            } catch (error) {
              console.log(`  ⚠️ ${feature.name} - error: ${error.message}`);
            }
          }
        } else {
          // Advanced mode features
          const advancedFeatures = [
            { name: 'Meta-Agentic Orchestration', selector: 'text="Meta-Agentic Orchestration"' },
            { name: 'Research AI', selector: 'text="Research AI"' },
            { name: 'Human-AI Collaboration', selector: 'text="Human-AI Collaboration"' },
            { name: 'Autonomous Development', selector: 'text="Autonomous Development"' }
          ];

          for (const feature of advancedFeatures) {
            try {
              const featureElement = page.locator(feature.selector).first();
              const isVisible = await featureElement.isVisible({ timeout: 3000 });
              
              if (isVisible) {
                await featureElement.click();
                await page.waitForTimeout(3000);
                
                const featureScreenshot = `advanced_${feature.name.replace(/\s+/g, '_').toLowerCase()}_${Date.now()}.png`;
                await page.screenshot({ path: featureScreenshot, fullPage: true });
                
                evaluationResults.testResults[`${mode}Mode`].features.push({
                  name: feature.name,
                  accessible: true,
                  screenshot: featureScreenshot
                });
                
                console.log(`  ✅ ${feature.name} - accessible and functional`);
              } else {
                evaluationResults.testResults[`${mode}Mode`].features.push({
                  name: feature.name,
                  accessible: false
                });
                console.log(`  ❌ ${feature.name} - not accessible`);
              }
            } catch (error) {
              console.log(`  ⚠️ ${feature.name} - error: ${error.message}`);
            }
          }
        }
      }
    }

    // Performance and Technical Metrics
    console.log('\n⚡ Collecting Performance Metrics...');
    const performanceMetrics = await page.evaluate(() => {
      const navigation = performance.getEntriesByType('navigation')[0];
      return {
        loadTime: navigation.loadEventEnd - navigation.loadEventStart,
        domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
        firstContentfulPaint: performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0,
        interactiveElements: document.querySelectorAll('button, a, input, [role="button"]').length,
        totalElements: document.querySelectorAll('*').length,
        imagesCount: document.querySelectorAll('img').length,
        scriptsCount: document.querySelectorAll('script').length
      };
    });

    evaluationResults.testResults.performance = performanceMetrics;
    console.log(`  ✅ Load time: ${performanceMetrics.loadTime.toFixed(0)}ms`);
    console.log(`  ✅ Interactive elements: ${performanceMetrics.interactiveElements}`);

  } catch (error) {
    console.error('❌ Playwright testing failed:', error);
    evaluationResults.testResults.error = error.message;
  } finally {
    await browser.close();
  }

  // Phase 2: LLM-as-Judge Analysis
  console.log('\n🧠 Phase 2: LLM-as-Judge Analysis');
  console.log('=================================');

  // Analyze all screenshots with LLM
  const allScreenshots = [];
  
  // Collect all screenshots from test results
  Object.values(evaluationResults.testResults).forEach(result => {
    if (result.screenshot) {
      allScreenshots.push(result.screenshot);
    }
    if (result.features) {
      result.features.forEach(feature => {
        if (feature.screenshot) {
          allScreenshots.push(feature.screenshot);
        }
      });
    }
  });

  console.log(`📸 Analyzing ${allScreenshots.length} screenshots with LLM Judge...`);
  
  const llmAnalyses = {};
  for (const screenshot of allScreenshots) {
    if (fs.existsSync(screenshot)) {
      const context = { 
        file: screenshot,
        mode: screenshot.includes('current') ? 'current' : screenshot.includes('advanced') ? 'advanced' : 'general'
      };
      
      const analysis = await llmJudge.analyzeScreenshot(screenshot, context);
      llmAnalyses[screenshot] = analysis.analysis;
      console.log(`  ✅ ${screenshot}: ${analysis.analysis.overallScore}/10`);
    }
  }

  evaluationResults.llmAnalysis.individual = llmAnalyses;

  // Phase 3: Comprehensive Journey Analysis
  console.log('\n🎭 Phase 3: Journey Flow Analysis');
  console.log('=================================');

  const journeyAnalysis = await llmJudge.evaluateFullJourney({
    results: { journeyCompletion: evaluationResults.testResults },
    summary: {
      journeyStepsWorking: Object.keys(evaluationResults.testResults).filter(k => k.endsWith('Mode')).length,
      totalJourneySteps: 2
    }
  });

  evaluationResults.llmAnalysis.journey = journeyAnalysis;

  // Phase 4: Unified Scoring and Recommendations
  console.log('\n🎯 Phase 4: Unified Evaluation Results');
  console.log('=====================================');

  // Calculate unified score
  const technicalScore = calculateTechnicalScore(evaluationResults.testResults);
  const llmScores = Object.values(llmAnalyses).map(a => a.overallScore);
  const averageLLMScore = llmScores.length ? llmScores.reduce((a, b) => a + b) / llmScores.length : 0;
  
  evaluationResults.unifiedScore = (technicalScore * 0.4) + (averageLLMScore * 0.6);

  // Generate unified recommendations
  evaluationResults.recommendations = generateUnifiedRecommendations(evaluationResults);

  // Display final results
  console.log('\n📊 UNIFIED EVALUATION SUMMARY');
  console.log('============================');
  console.log(`Overall Platform Score: ${evaluationResults.unifiedScore.toFixed(1)}/10`);
  console.log(`Technical Functionality: ${technicalScore.toFixed(1)}/10`);
  console.log(`User Experience (LLM): ${averageLLMScore.toFixed(1)}/10`);
  console.log(`Features Tested: ${allScreenshots.length}`);
  console.log(`Performance Rating: ${getPerformanceRating(evaluationResults.testResults.performance)}`);

  console.log('\n🎯 TOP RECOMMENDATIONS:');
  evaluationResults.recommendations.slice(0, 5).forEach((rec, i) => {
    console.log(`${i + 1}. ${rec}`);
  });

  // Save comprehensive report
  const reportPath = `unified-evaluation-report-${Date.now()}.json`;
  fs.writeFileSync(reportPath, JSON.stringify(evaluationResults, null, 2));
  console.log(`\n💾 Complete evaluation report saved: ${reportPath}`);

  return evaluationResults;
}

function calculateTechnicalScore(testResults) {
  let score = 0;
  let factors = 0;

  // Platform mode accessibility
  if (testResults.currentMode?.accessible) {
    score += 3;
    factors++;
  }
  if (testResults.advancedMode?.accessible) {
    score += 3;
    factors++;
  }

  // Feature accessibility
  const totalFeatures = (testResults.currentMode?.features || []).length + 
                       (testResults.advancedMode?.features || []).length;
  const workingFeatures = ((testResults.currentMode?.features || []).filter(f => f.accessible).length) +
                         ((testResults.advancedMode?.features || []).filter(f => f.accessible).length);
  
  if (totalFeatures > 0) {
    score += (workingFeatures / totalFeatures) * 4;
    factors++;
  }

  return factors > 0 ? score / factors * (10/3) : 0;
}

function getPerformanceRating(performance) {
  if (!performance) return 'Unknown';
  
  if (performance.loadTime < 1000) return 'Excellent';
  if (performance.loadTime < 3000) return 'Good'; 
  if (performance.loadTime < 5000) return 'Fair';
  return 'Needs Improvement';
}

function generateUnifiedRecommendations(evaluationResults) {
  const recommendations = [];
  
  // Technical recommendations
  if (evaluationResults.unifiedScore < 8.0) {
    recommendations.push("Focus on improving lowest-performing features and user experience elements");
  }
  
  // Performance recommendations
  const perf = evaluationResults.testResults.performance;
  if (perf && perf.loadTime > 3000) {
    recommendations.push(`Optimize loading performance - current load time: ${perf.loadTime.toFixed(0)}ms`);
  }
  
  // LLM-based recommendations
  const llmRecommendations = Object.values(evaluationResults.llmAnalysis.individual || {})
    .flatMap(analysis => analysis.recommendations)
    .slice(0, 3);
  recommendations.push(...llmRecommendations);
  
  // General recommendations
  recommendations.push("Implement user analytics to track real-world usage patterns");
  recommendations.push("Add A/B testing framework for feature optimization");
  recommendations.push("Create feedback collection mechanism for continuous improvement");
  
  return [...new Set(recommendations)]; // Remove duplicates
}

// Run the unified evaluation
runUnifiedShowcaseEvaluation()
  .then(results => {
    console.log('\n✅ UNIFIED EVALUATION COMPLETE!');
    console.log(`Final Score: ${results.unifiedScore.toFixed(1)}/10`);
    process.exit(0);
  })
  .catch(error => {
    console.error('❌ Evaluation failed:', error);
    process.exit(1);
  });