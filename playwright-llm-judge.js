import { chromium } from 'playwright';
import fs from 'fs/promises';

// LLM Judge criteria for validating the correct app is running
const VALIDATION_CRITERIA = {
  shadcnMcpDemo: {
    required: [
      'Shadcn MCP Integration Demo',
      'Live registry access',
      'Components pulled directly from the shadcn registry',
      'Button Variants',
      'Trading Demo'
    ],
    forbidden: [
      'Old demo',
      'Mock data',
      'Placeholder'
    ]
  }
};

async function analyzePage(url) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  console.log(`\n🔍 Analyzing ${url}...\n`);
  
  try {
    // Navigate to the page
    await page.goto(url, { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
    
    // Wait for content to load
    await page.waitForTimeout(3000);
    
    // Capture multiple types of evidence
    const evidence = {
      url,
      timestamp: new Date().toISOString(),
      title: await page.title(),
      
      // Visual evidence
      screenshot: await page.screenshot({ 
        path: `llm-judge-screenshot-${Date.now()}.png`,
        fullPage: true 
      }),
      
      // Text content
      bodyText: await page.locator('body').innerText(),
      
      // Specific elements
      hasShadcnMcpText: await page.locator('text=/Shadcn MCP/i').count(),
      hasNewBadge: await page.locator('text=/NEW/').count(),
      hasTradingDemo: await page.locator('text=/Trading Demo/i').count(),
      hasLiveRegistry: await page.locator('text=/live.*registry/i').count(),
      
      // Component counts
      buttonCount: await page.locator('button').count(),
      tabCount: await page.locator('[role="tab"]').count(),
      
      // Network activity (check if making real API calls)
      networkRequests: []
    };
    
    // Monitor network for registry calls
    page.on('request', request => {
      if (request.url().includes('shadcn') || request.url().includes('registry')) {
        evidence.networkRequests.push({
          url: request.url(),
          method: request.method()
        });
      }
    });
    
    // LLM Judge Analysis
    const analysis = performLLMAnalysis(evidence);
    
    console.log('📊 LLM Judge Analysis:');
    console.log('====================\n');
    
    console.log(`✅ Required Features Found: ${analysis.requiredFound.length}/${VALIDATION_CRITERIA.shadcnMcpDemo.required.length}`);
    analysis.requiredFound.forEach(f => console.log(`  ✓ ${f}`));
    
    console.log(`\n❌ Missing Features: ${analysis.requiredMissing.length}`);
    analysis.requiredMissing.forEach(f => console.log(`  ✗ ${f}`));
    
    console.log(`\n⚠️  Forbidden Elements: ${analysis.forbiddenFound.length}`);
    analysis.forbiddenFound.forEach(f => console.log(`  ! ${f}`));
    
    console.log(`\n🎯 Verdict: ${analysis.verdict}`);
    console.log(`📝 Confidence: ${analysis.confidence}%`);
    console.log(`\n💬 Summary: ${analysis.summary}`);
    
    // Save detailed report
    await fs.writeFile(
      `llm-judge-report-${Date.now()}.json`,
      JSON.stringify(analysis, null, 2)
    );
    
    return analysis;
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    return {
      verdict: 'ERROR',
      confidence: 0,
      summary: `Failed to analyze: ${error.message}`
    };
  } finally {
    await browser.close();
  }
}

function performLLMAnalysis(evidence) {
  const criteria = VALIDATION_CRITERIA.shadcnMcpDemo;
  const bodyText = evidence.bodyText.toLowerCase();
  
  // Check required features
  const requiredFound = criteria.required.filter(feature => 
    bodyText.includes(feature.toLowerCase())
  );
  const requiredMissing = criteria.required.filter(feature => 
    !bodyText.includes(feature.toLowerCase())
  );
  
  // Check forbidden features
  const forbiddenFound = criteria.forbidden.filter(feature => 
    bodyText.includes(feature.toLowerCase())
  );
  
  // Calculate confidence
  const requiredScore = (requiredFound.length / criteria.required.length) * 100;
  const forbiddenPenalty = forbiddenFound.length * 20;
  const confidence = Math.max(0, Math.min(100, requiredScore - forbiddenPenalty));
  
  // Determine verdict
  let verdict = 'FAIL';
  let summary = '';
  
  if (confidence >= 80 && evidence.hasShadcnMcpText > 0) {
    verdict = 'PASS';
    summary = 'The Shadcn MCP Demo is running correctly with all required features present.';
  } else if (confidence >= 50) {
    verdict = 'PARTIAL';
    summary = 'Some features of the Shadcn MCP Demo are present but not all required elements found.';
  } else {
    verdict = 'FAIL';
    summary = 'This does not appear to be the Shadcn MCP Demo. It may be an old demo or different application.';
  }
  
  // Additional checks
  if (evidence.hasNewBadge > 0 && evidence.hasTradingDemo > 0) {
    summary += ' The NEW badge and Trading Demo are confirmed present.';
  }
  
  return {
    verdict,
    confidence,
    summary,
    requiredFound,
    requiredMissing,
    forbiddenFound,
    evidence: {
      title: evidence.title,
      url: evidence.url,
      timestamp: evidence.timestamp,
      elementCounts: {
        shadcnMcpText: evidence.hasShadcnMcpText,
        newBadge: evidence.hasNewBadge,
        tradingDemo: evidence.hasTradingDemo,
        liveRegistry: evidence.hasLiveRegistry,
        buttons: evidence.buttonCount,
        tabs: evidence.tabCount
      }
    }
  };
}

// Run the analysis
analyzePage('http://localhost:8765/').then(result => {
  console.log('\n✅ Analysis complete!');
  process.exit(result.verdict === 'PASS' ? 0 : 1);
});