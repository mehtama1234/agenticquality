import { test, expect } from '@playwright/test';

test.describe('Comprehensive Platform Analysis', () => {
  test.setTimeout(60000); // Increase timeout to 60 seconds

  test('Analyze Main App', async ({ page }) => {
    console.log('=== MAIN APP ANALYSIS ===');
    
    await page.goto('http://localhost:5173', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);
    
    // Capture main app
    await page.screenshot({ path: 'screenshots/analysis-main-1.png', fullPage: true });
    
    // Analyze main app structure
    const mainAppAnalysis = await page.evaluate(() => {
      return {
        title: document.title,
        hasNavigation: !!document.querySelector('[class*="sidebar"]'),
        hasChatInterface: !!document.querySelector('textarea[placeholder*="business challenge"]'),
        totalButtons: document.querySelectorAll('button').length,
        totalInputs: document.querySelectorAll('input, textarea, select').length,
        hasProgressBar: !!document.querySelector('[role="progressbar"]'),
        hasCards: document.querySelectorAll('[data-slot="card"]').length,
        hasBadges: document.querySelectorAll('[data-slot="badge"]').length,
        primaryActions: Array.from(document.querySelectorAll('button[class*="primary"]')).map(btn => btn.textContent),
        navigationItems: Array.from(document.querySelectorAll('[class*="sidebar"] button')).map(btn => btn.textContent?.trim()).filter(Boolean).slice(0, 10),
        uiFeatures: {
          hasBlur: !!document.querySelector('[class*="blur"]'),
          hasGradient: !!document.querySelector('[class*="gradient"]'),
          hasShadow: !!document.querySelector('[class*="shadow"]'),
          hasAnimation: !!document.querySelector('[class*="animate"]'),
          hasTransition: !!document.querySelector('[class*="transition"]')
        }
      };
    });
    
    console.log('Main App Analysis:', JSON.stringify(mainAppAnalysis, null, 2));
    
    // Test navigation
    const buildSection = page.locator('text=BUILD').first();
    if (await buildSection.isVisible()) {
      await buildSection.click();
      await page.waitForTimeout(1000);
      
      // Try Guidelines Intelligence
      const guidelinesBtn = page.locator('button:has-text("Guidelines Intelligence")').first();
      if (await guidelinesBtn.isVisible()) {
        await guidelinesBtn.click();
        await page.waitForTimeout(2000);
        await page.screenshot({ path: 'screenshots/analysis-main-2-guidelines.png', fullPage: true });
      }
    }
  });

  test('Analyze Showcase Mode', async ({ page }) => {
    console.log('=== SHOWCASE MODE ANALYSIS ===');
    
    await page.goto('http://localhost:5173?showcase', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);
    
    // Capture showcase
    await page.screenshot({ path: 'screenshots/analysis-showcase-1.png', fullPage: true });
    
    // Analyze showcase structure
    const showcaseAnalysis = await page.evaluate(() => {
      return {
        title: document.title,
        totalButtons: document.querySelectorAll('button').length,
        totalInputs: document.querySelectorAll('input, textarea, select').length,
        hasProgressBar: !!document.querySelector('[role="progressbar"], [class*="progress"]'),
        hasCards: document.querySelectorAll('[class*="card"]').length,
        hasBadges: document.querySelectorAll('[class*="badge"]').length,
        navigationTabs: Array.from(document.querySelectorAll('button')).map(btn => btn.textContent?.trim()).filter(text => text && text.length < 30).slice(0, 15),
        uiFeatures: {
          hasBlur: !!document.querySelector('[class*="blur"]'),
          hasGradient: !!document.querySelector('[class*="gradient"]'),
          hasShadow: !!document.querySelector('[class*="shadow"]'),
          hasAnimation: !!document.querySelector('[class*="animate"]'),
          hasTransition: !!document.querySelector('[class*="transition"]'),
          hasReactFlow: !!document.querySelector('.react-flow'),
          hasCodeBlock: !!document.querySelector('pre, code')
        },
        colorClasses: Array.from(new Set(
          Array.from(document.querySelectorAll('*'))
            .flatMap(el => Array.from(el.classList))
            .filter(cls => cls.includes('bg-') || cls.includes('text-'))
        )).slice(0, 20)
      };
    });
    
    console.log('Showcase Analysis:', JSON.stringify(showcaseAnalysis, null, 2));
    
    // Try to navigate showcase tabs
    const agentCreationBtn = page.locator('button').filter({ hasText: /Agent Creation/i }).first();
    if (await agentCreationBtn.isVisible()) {
      await agentCreationBtn.click();
      await page.waitForTimeout(2000);
      await page.screenshot({ path: 'screenshots/analysis-showcase-2-agents.png', fullPage: true });
      
      // Check for comprehensive requirements
      const viewAllBtn = page.locator('button').filter({ hasText: /View All.*Agent/i }).first();
      if (await viewAllBtn.isVisible()) {
        await viewAllBtn.click();
        await page.waitForTimeout(2000);
        await page.screenshot({ path: 'screenshots/analysis-showcase-3-all-agents.png', fullPage: true });
      }
    }
  });

  test('Compare UI Polish and Features', async ({ page }) => {
    console.log('=== COMPARATIVE ANALYSIS ===');
    
    // Main app comparison data
    await page.goto('http://localhost:5173', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);
    
    const mainMetrics = await page.evaluate(() => {
      const computedStyles = window.getComputedStyle(document.body);
      return {
        fontFamily: computedStyles.fontFamily,
        backgroundColor: computedStyles.backgroundColor,
        totalElements: document.querySelectorAll('*').length,
        interactiveElements: document.querySelectorAll('button, input, textarea, select, a').length,
        visualEffects: {
          blurs: document.querySelectorAll('[class*="blur"]').length,
          gradients: document.querySelectorAll('[class*="gradient"]').length,
          shadows: document.querySelectorAll('[class*="shadow"]').length,
          animations: document.querySelectorAll('[class*="animate"]').length,
          transitions: document.querySelectorAll('[class*="transition"]').length
        }
      };
    });
    
    // Showcase comparison data
    await page.goto('http://localhost:5173?showcase', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);
    
    const showcaseMetrics = await page.evaluate(() => {
      const computedStyles = window.getComputedStyle(document.body);
      return {
        fontFamily: computedStyles.fontFamily,
        backgroundColor: computedStyles.backgroundColor,
        totalElements: document.querySelectorAll('*').length,
        interactiveElements: document.querySelectorAll('button, input, textarea, select, a').length,
        visualEffects: {
          blurs: document.querySelectorAll('[class*="blur"]').length,
          gradients: document.querySelectorAll('[class*="gradient"]').length,
          shadows: document.querySelectorAll('[class*="shadow"]').length,
          animations: document.querySelectorAll('[class*="animate"]').length,
          transitions: document.querySelectorAll('[class*="transition"]').length
        }
      };
    });
    
    console.log('=== COMPARISON RESULTS ===');
    console.log('Main App Metrics:', JSON.stringify(mainMetrics, null, 2));
    console.log('Showcase Metrics:', JSON.stringify(showcaseMetrics, null, 2));
    
    // Generate comparison summary
    const comparison = {
      elementDifference: showcaseMetrics.totalElements - mainMetrics.totalElements,
      interactiveDifference: showcaseMetrics.interactiveElements - mainMetrics.interactiveElements,
      visualEffectsDifference: {
        blurs: showcaseMetrics.visualEffects.blurs - mainMetrics.visualEffects.blurs,
        gradients: showcaseMetrics.visualEffects.gradients - mainMetrics.visualEffects.gradients,
        shadows: showcaseMetrics.visualEffects.shadows - mainMetrics.visualEffects.shadows,
        animations: showcaseMetrics.visualEffects.animations - mainMetrics.visualEffects.animations,
        transitions: showcaseMetrics.visualEffects.transitions - mainMetrics.visualEffects.transitions
      }
    };
    
    console.log('=== DIFFERENCE ANALYSIS ===');
    console.log(JSON.stringify(comparison, null, 2));
  });
});