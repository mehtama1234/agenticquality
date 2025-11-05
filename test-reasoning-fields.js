const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  console.log('📋 Testing DSPy Reasoning Fields Integration...\n');

  // Navigate to the app
  await page.goto('http://localhost:5173');
  await page.waitForTimeout(2000);

  // Test Workflow Builder
  console.log('1️⃣ Testing Workflow Builder...');
  await page.click('text=Workflow Extraction');
  await page.waitForTimeout(2000);

  // Take screenshot of workflow page
  await page.screenshot({ path: 'workflow-reasoning-test.png', fullPage: true });

  // Check for reasoning fields in workflow steps
  const workflowSteps = await page.$$('.space-y-4 > div');
  console.log(`   Found ${workflowSteps.length} workflow steps`);

  // Look for reasoning text in the page
  const reasoningTexts = await page.evaluate(() => {
    const texts = [];
    const elements = document.querySelectorAll('*');
    elements.forEach(el => {
      if (el.textContent && (
        el.textContent.includes('What This Means') ||
        el.textContent.includes('Why We Need This') ||
        el.textContent.includes('what_this_means') ||
        el.textContent.includes('why_we_need_this') ||
        el.textContent.includes('causal_mechanism')
      )) {
        texts.push(el.textContent.substring(0, 100));
      }
    });
    return texts;
  });

  console.log(`   Found ${reasoningTexts.length} reasoning field references`);

  // Test Platform Design Builder
  console.log('\n2️⃣ Testing Platform Design Builder...');
  await page.click('text=Platform Design');
  await page.waitForTimeout(2000);

  await page.screenshot({ path: 'platform-reasoning-test.png', fullPage: true });

  // Test AI Agents Builder
  console.log('\n3️⃣ Testing AI Agents Builder...');
  await page.click('text=AI Agent Recommendations');
  await page.waitForTimeout(2000);

  await page.screenshot({ path: 'agents-reasoning-test.png', fullPage: true });

  // Check for DSPy reasoning in AI panel
  const aiPanels = await page.$$('[class*="purple"]');
  console.log(`   Found ${aiPanels.length} AI Intelligence panels`);

  console.log('\n✅ Test Complete! Screenshots saved.');
  console.log('   - workflow-reasoning-test.png');
  console.log('   - platform-reasoning-test.png');
  console.log('   - agents-reasoning-test.png');

  await browser.close();
})();