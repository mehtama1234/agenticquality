const { chromium } = require('playwright');

async function scrollStage2() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    console.log('Navigating to Clean Pipeline Interface...');
    await page.goto('http://localhost:5174/', { waitUntil: 'networkidle' });

    // Click on Clean Pipeline Interface
    await page.click('text=Clean Pipeline Interface', { timeout: 5000 });
    await page.waitForTimeout(2000);

    // Click on Stage 2
    await page.click('[data-stage="2"], .stage-2, button:has-text("Stage 2")', { timeout: 5000 });
    await page.waitForTimeout(3000);

    // Scroll down to see if AI Agents content is below
    console.log('Scrolling down to find AI Agents content...');
    await page.evaluate(() => {
      window.scrollTo(0, window.innerHeight);
    });
    await page.waitForTimeout(1000);

    // Take screenshot after scrolling
    await page.screenshot({
      path: 'stage2_scrolled.png',
      fullPage: true
    });
    console.log('Stage 2 scrolled screenshot saved');

    // Look for specific AI Agents content
    const qualityAgent = await page.locator('text=Quality Assurance Agent').first();
    const agentsPortfolio = await page.locator('text=AI Agents Portfolio').first();

    console.log('Quality Assurance Agent visible:', await qualityAgent.isVisible());
    console.log('AI Agents Portfolio visible:', await agentsPortfolio.isVisible());

    // Try to scroll the Quality Assurance Agent into view
    if (await qualityAgent.count() > 0) {
      await qualityAgent.scrollIntoViewIfNeeded();
      await page.waitForTimeout(1000);

      await page.screenshot({
        path: 'stage2_agents_focused.png',
        fullPage: true
      });
      console.log('Stage 2 agents focused screenshot saved');
    }

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
}

scrollStage2();