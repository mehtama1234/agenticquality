import { test, expect } from '@playwright/test';

test.describe('Main App - Holistic Testing', () => {
  test('Complete user journey and feature assessment', async ({ page }) => {
    // Navigate to main app
    await page.goto('http://localhost:5173');
    await page.waitForLoadState('networkidle');
    
    // Take initial screenshot
    await page.screenshot({ 
      path: 'screenshots/main-1-initial-load.png',
      fullPage: true 
    });

    // Test 1: Navigation Structure
    console.log('Testing Navigation Structure...');
    
    // Check sidebar sections
    await expect(page.getByText('DISCOVER')).toBeVisible();
    await expect(page.getByText('BUILD')).toBeVisible();
    await expect(page.getByText('OPERATE')).toBeVisible();
    await expect(page.getByText('ANALYZE')).toBeVisible();
    
    // Expand BUILD section
    const buildSection = page.getByText('BUILD');
    await buildSection.click();
    await page.waitForTimeout(500);
    
    await page.screenshot({ 
      path: 'screenshots/main-2-build-expanded.png',
      fullPage: true 
    });
    
    // Test 2: Guidelines Intelligence
    await page.getByRole('button', { name: /Guidelines Intelligence/i }).click();
    await page.waitForTimeout(1000);
    
    await page.screenshot({ 
      path: 'screenshots/main-3-guidelines-intelligence.png',
      fullPage: true 
    });
    
    // Check for key elements
    const hasGuidelinesContent = await page.locator('text=/guideline|requirement|analysis/i').count();
    console.log(`Guidelines content elements found: ${hasGuidelinesContent}`);
    
    // Test 3: Create AI Agents
    await page.getByRole('button', { name: /Create AI Agents/i }).click();
    await page.waitForTimeout(1000);
    
    await page.screenshot({ 
      path: 'screenshots/main-4-agent-creation.png',
      fullPage: true 
    });
    
    // Test 4: Design Workflow
    await page.getByRole('button', { name: /Design Workflow/i }).click();
    await page.waitForTimeout(1000);
    
    await page.screenshot({ 
      path: 'screenshots/main-5-workflow-designer.png',
      fullPage: true 
    });
    
    // Test 5: Test & Validate
    await page.getByRole('button', { name: /Test & Validate/i }).click();
    await page.waitForTimeout(1000);
    
    await page.screenshot({ 
      path: 'screenshots/main-6-test-validate.png',
      fullPage: true 
    });
    
    // Expand OPERATE section
    await page.getByText('OPERATE').click();
    await page.waitForTimeout(500);
    
    // Test 6: Annotation Queue
    await page.getByRole('button', { name: /Annotation Queue/i }).click();
    await page.waitForTimeout(1000);
    
    await page.screenshot({ 
      path: 'screenshots/main-7-annotation-queue.png',
      fullPage: true 
    });
    
    // Test 7: Collaboration
    await page.getByRole('button', { name: /Collaboration/i }).click();
    await page.waitForTimeout(1000);
    
    await page.screenshot({ 
      path: 'screenshots/main-8-collaboration.png',
      fullPage: true 
    });
    
    // Test 8: Check initial Problem Discovery
    await page.getByText('DISCOVER').click();
    await page.waitForTimeout(500);
    
    // Go back to Problem Discovery
    const discoverButton = page.locator('button').filter({ hasText: /Problem Discovery|Discover/i }).first();
    if (await discoverButton.isVisible()) {
      await discoverButton.click();
      await page.waitForTimeout(1000);
    }
    
    await page.screenshot({ 
      path: 'screenshots/main-9-problem-discovery.png',
      fullPage: true 
    });
    
    // Test 9: Role switching
    const roleSelect = page.locator('select').first();
    if (await roleSelect.isVisible()) {
      await roleSelect.selectOption('TECHNICAL_REVIEWER');
      await page.waitForTimeout(1000);
      
      await page.screenshot({ 
        path: 'screenshots/main-10-technical-reviewer-role.png',
        fullPage: true 
      });
      
      await roleSelect.selectOption('ADMIN');
      await page.waitForTimeout(1000);
      
      await page.screenshot({ 
        path: 'screenshots/main-11-admin-role.png',
        fullPage: true 
      });
    }
    
    // Analyze UI quality
    const analysis = await page.evaluate(() => {
      const elements = {
        buttons: document.querySelectorAll('button').length,
        inputs: document.querySelectorAll('input, textarea, select').length,
        cards: document.querySelectorAll('[data-slot="card"]').length,
        badges: document.querySelectorAll('[data-slot="badge"]').length,
        modals: document.querySelectorAll('[role="dialog"]').length,
        icons: document.querySelectorAll('svg').length,
        hasAnimations: !!document.querySelector('[class*="animate"]'),
        hasGradients: !!document.querySelector('[class*="gradient"]'),
        hasBlur: !!document.querySelector('[class*="blur"]'),
        responsiveClasses: !!document.querySelector('[class*="md:"], [class*="lg:"]')
      };
      
      return elements;
    });
    
    console.log('UI Analysis:', JSON.stringify(analysis, null, 2));
  });

  test('Test interactivity and user flows', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.waitForLoadState('networkidle');
    
    // Test chat interface
    const chatInput = page.locator('textarea[placeholder*="Describe your business challenge"]');
    if (await chatInput.isVisible()) {
      await chatInput.fill('I need to annotate medical images for pneumonia detection');
      await page.screenshot({ 
        path: 'screenshots/main-12-chat-input.png',
        fullPage: true 
      });
      
      // Try to send (button might be disabled until typing)
      const sendButton = page.locator('button').filter({ has: page.locator('svg[class*="send"]') });
      if (await sendButton.isEnabled()) {
        await sendButton.click();
        await page.waitForTimeout(2000);
        
        await page.screenshot({ 
          path: 'screenshots/main-13-chat-response.png',
          fullPage: true 
        });
      }
    }
    
    // Test search functionality
    const searchInput = page.locator('input[placeholder*="Search"]');
    if (await searchInput.isVisible()) {
      await searchInput.fill('workflow');
      await page.waitForTimeout(500);
      
      await page.screenshot({ 
        path: 'screenshots/main-14-search.png',
        fullPage: true 
      });
    }
    
    // Check for responsive design
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(500);
    
    await page.screenshot({ 
      path: 'screenshots/main-15-tablet-view.png',
      fullPage: true 
    });
    
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(500);
    
    await page.screenshot({ 
      path: 'screenshots/main-16-mobile-view.png',
      fullPage: true 
    });
  });
});