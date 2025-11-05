import { chromium } from 'playwright';
import fs from 'fs/promises';

async function captureDetailedScreenshots() {
  const browser = await chromium.launch({ headless: false }); // Run with UI to debug
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const page = await context.newPage();

  try {
    console.log('🚀 Starting Detailed DSPy Integration Testing...\n');

    // Navigate to the application
    await page.goto('http://localhost:3000');
    await page.waitForTimeout(3000);

    // Test Quality Rubrics with AI panel
    console.log('📋 Testing Quality Rubrics AI Intelligence Panel...');

    // Click on Quality Rubrics in sidebar
    await page.click('text=Quality Rubrics');
    await page.waitForTimeout(2000);

    // Look for and click on a specific rubric item to open detail view
    const rubricItems = await page.locator('.border-gray-200').all();
    console.log(`Found ${rubricItems.length} rubric items`);

    if (rubricItems.length > 0) {
      // Click the first rubric to open details
      await rubricItems[0].click();
      await page.waitForTimeout(2000);

      // Scroll down to see AI Intelligence panel if needed
      await page.evaluate(() => window.scrollBy(0, 500));
      await page.waitForTimeout(1000);
    }

    // Take screenshot of Quality Rubrics with AI panel
    const qualityScreenshot = await page.screenshot({ fullPage: true });
    await fs.writeFile('detailed-quality-rubrics-ai.png', qualityScreenshot);
    console.log('✅ Captured Quality Rubrics with AI Intelligence\n');

    // Check if AI Intelligence panel is visible
    const aiPanel = await page.locator('text=AI Quality Intelligence').isVisible();
    console.log(`AI Quality Intelligence panel visible: ${aiPanel}`);

    if (aiPanel) {
      // Take focused screenshot of just the AI panel
      const aiPanelElement = await page.locator('text=AI Quality Intelligence').locator('..').locator('..');
      const aiBoundingBox = await aiPanelElement.boundingBox();
      if (aiBoundingBox) {
        const focusedScreenshot = await page.screenshot({
          clip: aiBoundingBox
        });
        await fs.writeFile('ai-quality-panel-focused.png', focusedScreenshot);
        console.log('✅ Captured focused AI Quality Intelligence panel\n');
      }
    }

    // Test Platform Design
    console.log('🎨 Testing Platform Design AI Intelligence Panel...');
    await page.click('text=Platform Design');
    await page.waitForTimeout(2000);

    // Click on first platform component
    const platformItems = await page.locator('.border-gray-200').all();
    if (platformItems.length > 0) {
      await platformItems[0].click();
      await page.waitForTimeout(2000);
      await page.evaluate(() => window.scrollBy(0, 500));
    }

    const platformScreenshot = await page.screenshot({ fullPage: true });
    await fs.writeFile('detailed-platform-design-ai.png', platformScreenshot);
    console.log('✅ Captured Platform Design with AI Intelligence\n');

    // Check for AI Design Intelligence panel
    const designPanel = await page.locator('text=AI Design Intelligence').isVisible();
    console.log(`AI Design Intelligence panel visible: ${designPanel}`);

    // Test Workflow Builder
    console.log('⚙️ Testing Workflow AI Process Intelligence Panel...');
    await page.click('text=Workflow Steps');
    await page.waitForTimeout(2000);

    // Click on first workflow step
    const workflowItems = await page.locator('.border-gray-200').all();
    if (workflowItems.length > 0) {
      await workflowItems[0].click();
      await page.waitForTimeout(2000);
      await page.evaluate(() => window.scrollBy(0, 500));
    }

    const workflowScreenshot = await page.screenshot({ fullPage: true });
    await fs.writeFile('detailed-workflow-ai.png', workflowScreenshot);
    console.log('✅ Captured Workflow with AI Process Intelligence\n');

    // Check for AI Process Intelligence panel
    const processPanel = await page.locator('text=AI Process Intelligence').isVisible();
    console.log(`AI Process Intelligence panel visible: ${processPanel}`);

    // Test AI Agents
    console.log('🤖 Testing AI Agents Smart Recommendations Panel...');
    await page.click('text=AI Agents');
    await page.waitForTimeout(2000);

    // Click on first AI agent
    const agentItems = await page.locator('.border-gray-200').all();
    if (agentItems.length > 0) {
      await agentItems[0].click();
      await page.waitForTimeout(2000);
      await page.evaluate(() => window.scrollBy(0, 500));
    }

    const agentsScreenshot = await page.screenshot({ fullPage: true });
    await fs.writeFile('detailed-ai-agents.png', agentsScreenshot);
    console.log('✅ Captured AI Agents with Smart Recommendations\n');

    // Check for Smart Agent Recommendations panel
    const agentPanel = await page.locator('text=AI Agent Intelligence').isVisible();
    console.log(`AI Agent Intelligence panel visible: ${agentPanel}`);

    // Verify color scheme
    console.log('\n🎨 Verifying Color Scheme...');

    // Check for purple color classes
    const purpleElements = await page.locator('[class*="purple"]').count();
    const grayElements = await page.locator('[class*="gray"]').count();

    console.log(`Found ${purpleElements} purple-styled elements`);
    console.log(`Found ${grayElements} gray-styled elements`);

    // Check for non-compliant colors
    const blueElements = await page.locator('[class*="blue-"][class*="bg-"], [class*="blue-"][class*="text-"], [class*="blue-"][class*="border-"]').count();
    const greenElements = await page.locator('[class*="green-"][class*="bg-"], [class*="green-"][class*="text-"], [class*="green-"][class*="border-"]').count();
    const tealElements = await page.locator('[class*="teal-"]').count();
    const cyanElements = await page.locator('[class*="cyan-"]').count();

    if (blueElements > 0 || greenElements > 0 || tealElements > 0 || cyanElements > 0) {
      console.log(`⚠️  Found non-compliant colors: blue=${blueElements}, green=${greenElements}, teal=${tealElements}, cyan=${cyanElements}`);
    } else {
      console.log('✅ Color scheme is compliant (purple/gray/white only)');
    }

    console.log('\n✨ Detailed testing complete!');
    console.log('Check the generated screenshots to see the AI Intelligence panels');

  } catch (error) {
    console.error('❌ Error during testing:', error);
  } finally {
    await page.waitForTimeout(5000); // Keep browser open for 5 seconds to observe
    await browser.close();
  }
}

captureDetailedScreenshots().catch(console.error);