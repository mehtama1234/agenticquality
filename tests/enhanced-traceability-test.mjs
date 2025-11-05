import { chromium } from 'playwright';
import fs from 'fs';

// Extraction categories to validate
const EXTRACTION_CATEGORIES = {
  QUALITY_THRESHOLD: { name: 'quality_threshold', displayName: 'Quality Threshold', expectedColor: 'green' },
  WORKFLOW_STEP: { name: 'workflow_step', displayName: 'Workflow Step', expectedColor: 'blue' },
  CLASSIFICATION_RULE: { name: 'classification_rule', displayName: 'Classification Rule', expectedColor: 'purple' },
  ANNOTATION_SPECIFICATION: { name: 'annotation_specification', displayName: 'Annotation Specification', expectedColor: 'orange' },
  MEASUREMENT_METRIC: { name: 'measurement_metric', displayName: 'Measurement Metric', expectedColor: 'yellow' },
  EDGE_CASE_HANDLING: { name: 'edge_case_handling', displayName: 'Edge Case Handling', expectedColor: 'red' },
  COMPLIANCE_CONSTRAINT: { name: 'compliance_constraint', displayName: 'Compliance Constraint', expectedColor: 'pink' },
  DOMAIN_KNOWLEDGE: { name: 'domain_knowledge', displayName: 'Domain Knowledge', expectedColor: 'teal' },
  AI_AGENT_CAPABILITY: { name: 'ai_agent_capability', displayName: 'AI Agent Capability', expectedColor: 'indigo' },
  SUCCESS_METRIC: { name: 'success_metric', displayName: 'Success Metric', expectedColor: 'cyan' },
  FEEDBACK_MECHANISM: { name: 'feedback_mechanism', displayName: 'Feedback Mechanism', expectedColor: 'amber' }
};

// Test samples to validate against
const TEST_SAMPLES = {
  'Medical Radiology': {
    expectedCategories: ['quality_threshold', 'compliance_constraint', 'workflow_step', 'measurement_metric'],
    expectedThresholds: ['97% accuracy', 'HIPAA compliance']
  },
  'Financial Invoice': {
    expectedCategories: ['quality_threshold', 'compliance_constraint', 'annotation_specification', 'success_metric'],
    expectedThresholds: ['99.5% accuracy', 'PCI DSS compliance']
  },
  'Customer Support': {
    expectedCategories: ['quality_threshold', 'workflow_step', 'measurement_metric', 'success_metric'],
    expectedThresholds: ['97% sentiment accuracy', '30 seconds response time']
  }
};

async function testEnhancedTraceability() {
  console.log('🔍 Enhanced Traceability Comprehensive Test Suite');
  console.log('='.repeat(60));
  
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  const testResults = {
    timestamp: new Date().toISOString(),
    categories: {},
    samples: {},
    llmValidation: {},
    colorCoding: {},
    overallPass: true
  };

  try {
    // Navigate to Quality Intelligence
    console.log('\n📊 Step 1: Navigating to Quality Intelligence...');
    await page.goto('http://localhost:3002');
    await page.click('text=Quality IntelligenceReal-time quality analytics');
    await page.waitForTimeout(2000);

    // Test each sample
    for (const [sampleName, sampleExpectations] of Object.entries(TEST_SAMPLES)) {
      console.log(`\n📋 Testing Sample: ${sampleName}`);
      console.log('-'.repeat(40));
      
      testResults.samples[sampleName] = {
        started: new Date().toISOString(),
        categoriesFound: [],
        categoriesMissing: [],
        validationPassed: false
      };

      // Click on sample
      console.log(`  ⏱️  Clicking ${sampleName}...`);
      await page.locator(`text=${sampleName}`).locator('..').locator('..').click();
      
      // Wait for processing
      console.log('  ⏱️  Waiting for extraction to complete...');
      await page.waitForTimeout(8000);
      
      // Click Enhanced Traceability tab
      console.log('  📍 Navigating to Enhanced Traceability tab...');
      await page.click('button:has-text("Enhanced Traceability")');
      await page.waitForTimeout(2000);
      
      // Take full screenshot
      const fullScreenshotPath = `screenshots/traceability-${sampleName.replace(/\s+/g, '-').toLowerCase()}-full.png`;
      await page.screenshot({ 
        path: fullScreenshotPath,
        fullPage: true 
      });
      console.log(`  📸 Full screenshot saved: ${fullScreenshotPath}`);

      // Analyze categories present
      console.log('\n  🔍 Analyzing Categories:');
      for (const [categoryKey, categoryInfo] of Object.entries(EXTRACTION_CATEGORIES)) {
        const categoryElements = await page.locator(`text=/${categoryInfo.displayName}/i`).count();
        const hasCategory = categoryElements > 0;
        
        if (!testResults.categories[categoryInfo.name]) {
          testResults.categories[categoryInfo.name] = {
            displayName: categoryInfo.displayName,
            expectedColor: categoryInfo.expectedColor,
            foundInSamples: []
          };
        }
        
        if (hasCategory) {
          testResults.categories[categoryInfo.name].foundInSamples.push(sampleName);
          testResults.samples[sampleName].categoriesFound.push(categoryInfo.name);
          console.log(`    ✅ ${categoryInfo.displayName}: Found (${categoryElements} instances)`);
          
          // Take category-specific screenshot
          try {
            const firstElement = await page.locator(`text=/${categoryInfo.displayName}/i`).first();
            await firstElement.scrollIntoViewIfNeeded();
            await page.waitForTimeout(500);
            
            const categoryScreenshot = `screenshots/traceability-${sampleName.replace(/\s+/g, '-').toLowerCase()}-${categoryInfo.name}.png`;
            await page.screenshot({ 
              path: categoryScreenshot,
              clip: await firstElement.boundingBox()
            });
            console.log(`       📸 Category screenshot: ${categoryScreenshot}`);
          } catch (e) {
            console.log(`       ⚠️  Could not capture individual screenshot for ${categoryInfo.displayName}`);
          }
        } else {
          console.log(`    ❌ ${categoryInfo.displayName}: Not found`);
        }
      }

      // Check for expected categories
      console.log('\n  📊 Validating Expected Categories:');
      for (const expectedCat of sampleExpectations.expectedCategories) {
        if (testResults.samples[sampleName].categoriesFound.includes(expectedCat)) {
          console.log(`    ✅ Expected: ${expectedCat} - FOUND`);
        } else {
          console.log(`    ❌ Expected: ${expectedCat} - MISSING`);
          testResults.samples[sampleName].categoriesMissing.push(expectedCat);
          testResults.overallPass = false;
        }
      }

      // Test color coding
      console.log('\n  🎨 Testing Color Coding:');
      const colorValidation = await validateColorCoding(page);
      testResults.colorCoding[sampleName] = colorValidation;
      
      // Go back to sample selection
      console.log('\n  ↩️  Returning to sample selection...');
      await page.click('a:has-text("Quality Intelligence")');
      await page.waitForTimeout(2000);
    }

    // Generate LLM validation prompt
    console.log('\n\n🤖 Generating LLM Validation Report...');
    const llmValidationReport = await generateLLMValidation(testResults);
    testResults.llmValidation = llmValidationReport;

    // Save test results
    const resultsPath = 'test-results/enhanced-traceability-test-results.json';
    fs.mkdirSync('test-results', { recursive: true });
    fs.writeFileSync(resultsPath, JSON.stringify(testResults, null, 2));
    console.log(`\n💾 Test results saved to: ${resultsPath}`);

    // Print summary
    console.log('\n' + '='.repeat(60));
    console.log('📊 TEST SUMMARY');
    console.log('='.repeat(60));
    console.log(`Overall Status: ${testResults.overallPass ? '✅ PASSED' : '❌ FAILED'}`);
    console.log(`\nCategories Coverage:`);
    for (const [catName, catData of Object.entries(testResults.categories)]) {
      console.log(`  ${catData.displayName}: Found in ${catData.foundInSamples.length}/3 samples`);
    }

  } catch (error) {
    console.error('❌ Test Error:', error);
    testResults.error = error.message;
    testResults.overallPass = false;
  } finally {
    await browser.close();
  }

  return testResults;
}

async function validateColorCoding(page) {
  const colorValidation = {
    explicit: { found: false, color: null },
    inferred: { found: false, color: null },
    assumed: { found: false, color: null }
  };

  try {
    // Look for source type badges
    const explicitBadges = await page.locator('text=explicit').count();
    const inferredBadges = await page.locator('text=inferred').count();
    const assumedBadges = await page.locator('text=assumed').count();

    colorValidation.explicit.found = explicitBadges > 0;
    colorValidation.inferred.found = inferredBadges > 0;
    colorValidation.assumed.found = assumedBadges > 0;

    console.log(`    Source Types - Explicit: ${explicitBadges}, Inferred: ${inferredBadges}, Assumed: ${assumedBadges}`);

    // Check for color classes
    if (explicitBadges > 0) {
      const explicitElement = await page.locator('text=explicit').first();
      const className = await explicitElement.getAttribute('class');
      colorValidation.explicit.color = className?.includes('green') ? 'green' : 'unknown';
    }

  } catch (e) {
    console.log('    ⚠️  Color validation error:', e.message);
  }

  return colorValidation;
}

async function generateLLMValidation(testResults) {
  // Create a structured prompt for LLM validation
  const prompt = `
You are a QA expert reviewing the Enhanced Traceability feature of a Quality Intelligence system.

SYSTEM DESCRIPTION:
The system extracts quality requirements from annotation guidelines and displays them in an Enhanced Traceability tab with:
- 11 extraction categories (quality_threshold, workflow_step, etc.)
- Color-coded source types (explicit=green, inferred=blue, assumed=amber)
- Visual hierarchy and categorization

TEST RESULTS TO VALIDATE:
${JSON.stringify(testResults, null, 2)}

Please evaluate:
1. Category Coverage: Are the right categories being extracted for each domain?
2. Color Coding: Is the color coding system working correctly?
3. Missing Elements: What important categories or features are missing?
4. User Experience: Would this traceability view be useful for annotation teams?
5. Overall Quality: Rate the implementation from 1-10

Provide a structured assessment with specific recommendations.
`;

  return {
    validationPrompt: prompt,
    timestamp: new Date().toISOString(),
    awaitingLLMResponse: true,
    instructions: "Run this prompt through an LLM to get quality assessment"
  };
}

// Run the test
console.log('🚀 Starting Enhanced Traceability Test Suite...\n');
testEnhancedTraceability()
  .then(results => {
    console.log('\n✅ Test completed successfully');
    if (!results.overallPass) {
      console.log('⚠️  Some tests failed. Check test-results/enhanced-traceability-test-results.json for details.');
      process.exit(1);
    }
  })
  .catch(error => {
    console.error('❌ Test suite failed:', error);
    process.exit(1);
  });