import { test, expect } from '@playwright/test';

test.describe('Showcase Mode - Holistic Testing', () => {
  test('Complete showcase journey and advanced features', async ({ page }) => {
    // Navigate to showcase mode
    await page.goto('http://localhost:5173?showcase');
    await page.waitForLoadState('networkidle');
    
    // Take initial screenshot
    await page.screenshot({ 
      path: 'screenshots/showcase-1-initial.png',
      fullPage: true 
    });

    // Test 1: Journey Mode - Act 1 Upload & Extract
    console.log('Testing Journey Mode - Act 1: Upload & Extract...');
    
    // Check if we're on upload-extract experience
    const uploadSection = page.locator('text=/upload|extract|guideline/i').first();
    if (await uploadSection.isVisible()) {
      await page.screenshot({ 
        path: 'screenshots/showcase-2-upload-extract.png',
        fullPage: true 
      });
      
      // Look for file upload or drag-drop area
      const uploadArea = page.locator('[class*="upload"], [class*="drag"], [class*="drop"]').first();
      if (await uploadArea.isVisible()) {
        console.log('Upload area found');
      }
      
      // Check for "Next" or progression button
      const nextButton = page.locator('button').filter({ hasText: /next|continue|proceed/i }).first();
      if (await nextButton.isVisible()) {
        await nextButton.click();
        await page.waitForTimeout(1500);
      }
    }
    
    // Test 2: Journey Mode - Act 2 Agent Creation
    console.log('Testing Journey Mode - Act 2: Agent Creation...');
    
    // Navigate to agent creation if not already there
    const agentCreationTab = page.locator('button').filter({ hasText: /agent creation/i }).first();
    if (await agentCreationTab.isVisible()) {
      await agentCreationTab.click();
      await page.waitForTimeout(1500);
    }
    
    await page.screenshot({ 
      path: 'screenshots/showcase-3-agent-creation.png',
      fullPage: true 
    });
    
    // Test the comprehensive requirements button if available
    const viewAllButton = page.getByRole('button', { name: /View All 26\+ Agent Requirements/i });
    if (await viewAllButton.isVisible()) {
      await viewAllButton.click();
      await page.waitForTimeout(1500);
      
      await page.screenshot({ 
        path: 'screenshots/showcase-4-all-requirements.png',
        fullPage: true 
      });
      
      // Test category filters
      const visionFilter = page.getByRole('button', { name: /Vision/i }).first();
      if (await visionFilter.isVisible()) {
        await visionFilter.click();
        await page.waitForTimeout(500);
        
        await page.screenshot({ 
          path: 'screenshots/showcase-5-vision-filtered.png',
          fullPage: true 
        });
      }
      
      // Go back
      const backButton = page.getByRole('button', { name: /Back/i }).first();
      if (await backButton.isVisible()) {
        await backButton.click();
        await page.waitForTimeout(1000);
      }
    }
    
    // Test extraction flow
    const extractButton = page.getByRole('button', { name: /Extract Requirements/i });
    if (await extractButton.isVisible()) {
      await extractButton.click();
      await page.waitForTimeout(3000);
      
      await page.screenshot({ 
        path: 'screenshots/showcase-6-extraction-progress.png',
        fullPage: true 
      });
      
      // Check for human review stage
      const approveButton = page.getByRole('button', { name: /Approve/i }).first();
      if (await approveButton.isVisible()) {
        await page.screenshot({ 
          path: 'screenshots/showcase-7-human-review.png',
          fullPage: true 
        });
        await approveButton.click();
        await page.waitForTimeout(1000);
      }
    }
    
    // Test 3: Journey Mode - Act 3 Workflow Builder
    console.log('Testing Journey Mode - Act 3: Workflow Builder...');
    
    const workflowTab = page.locator('button').filter({ hasText: /workflow/i }).first();
    if (await workflowTab.isVisible()) {
      await workflowTab.click();
      await page.waitForTimeout(1500);
      
      await page.screenshot({ 
        path: 'screenshots/showcase-8-workflow-builder.png',
        fullPage: true 
      });
    }
    
    // Test 4: Journey Mode - Act 4 Results
    console.log('Testing Journey Mode - Act 4: Results & ROI...');
    
    const resultsTab = page.locator('button').filter({ hasText: /results|roi/i }).first();
    if (await resultsTab.isVisible()) {
      await resultsTab.click();
      await page.waitForTimeout(1500);
      
      await page.screenshot({ 
        path: 'screenshots/showcase-9-results-dashboard.png',
        fullPage: true 
      });
    }
    
    // Test 5: Platform Mode Toggle (Current vs Advanced)
    console.log('Testing Platform Mode Toggle...');
    
    const platformToggle = page.locator('button').filter({ hasText: /advanced|current/i }).first();
    if (await platformToggle.isVisible()) {
      await platformToggle.click();
      await page.waitForTimeout(1500);
      
      await page.screenshot({ 
        path: 'screenshots/showcase-10-advanced-mode.png',
        fullPage: true 
      });
      
      // Test Meta-Agentic Orchestration
      const metaOrchestration = page.locator('button').filter({ hasText: /meta.*orchestration/i }).first();
      if (await metaOrchestration.isVisible()) {
        await metaOrchestration.click();
        await page.waitForTimeout(1500);
        
        await page.screenshot({ 
          path: 'screenshots/showcase-11-meta-orchestration.png',
          fullPage: true 
        });
      }
      
      // Test Research-Driven Creation
      const researchDriven = page.locator('button').filter({ hasText: /research/i }).first();
      if (await researchDriven.isVisible()) {
        await researchDriven.click();
        await page.waitForTimeout(1500);
        
        await page.screenshot({ 
          path: 'screenshots/showcase-12-research-driven.png',
          fullPage: true 
        });
      }
    }
    
    // Analyze showcase quality
    const showcaseAnalysis = await page.evaluate(() => {
      const features = {
        hasAnimations: document.querySelectorAll('[class*="animate"]').length,
        hasGradients: document.querySelectorAll('[class*="gradient"]').length,
        hasTransitions: document.querySelectorAll('[class*="transition"]').length,
        hasBackdrop: document.querySelectorAll('[class*="backdrop"]').length,
        interactiveElements: document.querySelectorAll('button, [role="button"]').length,
        progressIndicators: document.querySelectorAll('[role="progressbar"], [class*="progress"]').length,
        cards: document.querySelectorAll('[class*="card"]').length,
        badges: document.querySelectorAll('[class*="badge"]').length,
        hasReactFlow: !!document.querySelector('.react-flow'),
        hasCharts: !!document.querySelector('[class*="chart"], [class*="graph"]'),
        hasCodeBlocks: !!document.querySelector('pre, code'),
        totalSVGs: document.querySelectorAll('svg').length
      };
      
      return features;
    });
    
    console.log('Showcase Analysis:', JSON.stringify(showcaseAnalysis, null, 2));
  });

  test('Test feature components and interactivity', async ({ page }) => {
    await page.goto('http://localhost:5173?showcase');
    await page.waitForLoadState('networkidle');
    
    // Test Multi-Modal Capabilities
    const multiModal = page.locator('button').filter({ hasText: /multi.*modal/i }).first();
    if (await multiModal.isVisible()) {
      await multiModal.click();
      await page.waitForTimeout(1500);
      
      await page.screenshot({ 
        path: 'screenshots/showcase-13-multi-modal.png',
        fullPage: true 
      });
    }
    
    // Test AI Agents Arsenal
    const agentsArsenal = page.locator('button').filter({ hasText: /agents.*arsenal/i }).first();
    if (await agentsArsenal.isVisible()) {
      await agentsArsenal.click();
      await page.waitForTimeout(1500);
      
      await page.screenshot({ 
        path: 'screenshots/showcase-14-agents-arsenal.png',
        fullPage: true 
      });
    }
    
    // Test Smart Sample Selection
    const smartSelection = page.locator('button').filter({ hasText: /smart.*selection/i }).first();
    if (await smartSelection.isVisible()) {
      await smartSelection.click();
      await page.waitForTimeout(1500);
      
      await page.screenshot({ 
        path: 'screenshots/showcase-15-smart-selection.png',
        fullPage: true 
      });
    }
    
    // Test Real-Time AI Assistance
    const aiAssistance = page.locator('button').filter({ hasText: /ai.*assistance/i }).first();
    if (await aiAssistance.isVisible()) {
      await aiAssistance.click();
      await page.waitForTimeout(1500);
      
      await page.screenshot({ 
        path: 'screenshots/showcase-16-ai-assistance.png',
        fullPage: true 
      });
    }
    
    // Compare UI polish between main and showcase
    const uiComparison = await page.evaluate(() => {
      const styles = window.getComputedStyle(document.body);
      const rootStyles = window.getComputedStyle(document.documentElement);
      
      return {
        bodyBackground: styles.background,
        fontFamily: styles.fontFamily,
        hasCustomProperties: document.documentElement.style.cssText.includes('--'),
        hasDarkMode: document.documentElement.classList.contains('dark'),
        totalGradients: document.querySelectorAll('[class*="gradient"]').length,
        totalBlurs: document.querySelectorAll('[class*="blur"]').length,
        totalShadows: document.querySelectorAll('[class*="shadow"]').length,
        totalRounded: document.querySelectorAll('[class*="rounded"]').length
      };
    });
    
    console.log('UI Polish Comparison:', JSON.stringify(uiComparison, null, 2));
  });
});