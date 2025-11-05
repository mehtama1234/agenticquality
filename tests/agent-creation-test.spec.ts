import { test, expect } from '@playwright/test';

test.describe('Dynamic Agent Creation Showcase', () => {
  test('should display agent creation with guideline requirements', async ({ page }) => {
    // Navigate to the showcase
    await page.goto('http://localhost:5173?showcase');
    
    // Wait for the page to load
    await page.waitForLoadState('networkidle');
    
    // Take screenshot of initial state
    await page.screenshot({ 
      path: 'screenshots/1-showcase-homepage.png',
      fullPage: true 
    });

    // Click on Agent Creation tab
    await page.getByRole('button', { name: /Agent Creation/i }).click();
    await page.waitForTimeout(1000);
    
    // Take screenshot of agent creation page
    await page.screenshot({ 
      path: 'screenshots/2-agent-creation-initial.png',
      fullPage: true 
    });

    // Click on "View All 26+ Agent Requirements Analysis" button
    const viewAllButton = page.getByRole('button', { name: /View All 26\+ Agent Requirements Analysis/i });
    await expect(viewAllButton).toBeVisible();
    await viewAllButton.click();
    await page.waitForTimeout(1500);
    
    // Take screenshot of comprehensive requirements
    await page.screenshot({ 
      path: 'screenshots/3-all-requirements-overview.png',
      fullPage: true 
    });

    // Click on Vision category filter
    await page.getByRole('button', { name: /Vision/i }).first().click();
    await page.waitForTimeout(500);
    
    // Take screenshot of vision agents
    await page.screenshot({ 
      path: 'screenshots/4-vision-agents-filtered.png',
      fullPage: true 
    });

    // Expand first agent to see details
    const firstAgent = page.locator('.bg-white.border-2').first();
    await firstAgent.click();
    await page.waitForTimeout(500);
    
    // Take screenshot of expanded agent details
    await page.screenshot({ 
      path: 'screenshots/5-agent-details-expanded.png',
      fullPage: true 
    });

    // Go back and test the creation flow
    await page.getByRole('button', { name: /Back to Agent Creation/i }).click();
    await page.waitForTimeout(500);
    
    // Click "Extract Requirements & Create Agent"
    await page.getByRole('button', { name: /Extract Requirements & Create Agent/i }).click();
    await page.waitForTimeout(2000);
    
    // Take screenshot of extraction progress
    await page.screenshot({ 
      path: 'screenshots/6-requirement-extraction.png',
      fullPage: true 
    });

    // Wait for human review stage (simulated progress)
    await page.waitForTimeout(5000);
    
    // If human review is visible, take screenshot
    const approveButton = page.getByRole('button', { name: /Approve/i }).first();
    if (await approveButton.isVisible({ timeout: 5000 })) {
      await page.screenshot({ 
        path: 'screenshots/7-human-review-stage.png',
        fullPage: true 
      });
      
      // Click approve on first requirement
      await approveButton.click();
      await page.waitForTimeout(500);
      
      // Take screenshot after approval
      await page.screenshot({ 
        path: 'screenshots/8-requirement-approved.png',
        fullPage: true 
      });
    }

    console.log('Test completed successfully!');
  });

  test('should verify all key elements are present', async ({ page }) => {
    await page.goto('http://localhost:5173?showcase');
    await page.waitForLoadState('networkidle');
    
    // Navigate to Agent Creation
    await page.getByRole('button', { name: /Agent Creation/i }).click();
    
    // Verify key elements
    await expect(page.getByText(/Guideline-Driven Agent Creation/i)).toBeVisible();
    await expect(page.getByText(/Medical Imaging Annotation Guideline/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /Extract Requirements & Create Agent/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /View All 26\+ Agent Requirements Analysis/i })).toBeVisible();
    
    // Click to view all requirements
    await page.getByRole('button', { name: /View All 26\+ Agent Requirements Analysis/i }).click();
    await page.waitForTimeout(1000);
    
    // Verify comprehensive view elements
    await expect(page.getByText(/Comprehensive Agent Requirements Analysis/i)).toBeVisible();
    await expect(page.getByText(/All 26\+ AI agents extracted from guideline analysis/i)).toBeVisible();
    
    // Verify category filters are present
    await expect(page.getByRole('button', { name: /Vision/i }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: /Speech/i }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: /Text/i }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: /Safety/i }).first()).toBeVisible();
    
    // Verify agent cards are present
    const agentCards = page.locator('.bg-white.border-2');
    const cardCount = await agentCards.count();
    expect(cardCount).toBeGreaterThan(0);
    
    console.log(`Found ${cardCount} agent requirement cards`);
    
    // Take final verification screenshot
    await page.screenshot({ 
      path: 'screenshots/9-verification-complete.png',
      fullPage: true 
    });
  });
});