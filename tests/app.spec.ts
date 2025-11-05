import { test, expect } from '@playwright/test';

test.describe('Agentic Quality Platform', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load the application', async ({ page }) => {
    // Check if the main title is visible
    await expect(page.locator('h1').filter({ hasText: 'Agentic Quality' })).toBeVisible();
    
    // Check if the subtitle is visible
    await expect(page.locator('text=AI Data Excellence')).toBeVisible();
  });

  test('should show the sidebar navigation', async ({ page }) => {
    // Check if all main navigation items are present
    await expect(page.locator('button').filter({ hasText: 'Discover' })).toBeVisible();
    await expect(page.locator('button').filter({ hasText: 'Build' })).toBeVisible();
    await expect(page.locator('button').filter({ hasText: 'Run' })).toBeVisible();
    await expect(page.locator('button').filter({ hasText: 'Improve' })).toBeVisible();
  });

  test('should have persona selector', async ({ page }) => {
    // Check if default persona is displayed
    await expect(page.locator('button').filter({ hasText: 'Operations Manager' })).toBeVisible();
    
    // Click to expand persona selector
    await page.locator('button').filter({ hasText: 'Operations Manager' }).click();
    
    // Check if other personas are visible
    await expect(page.locator('button').filter({ hasText: 'Data Scientist' })).toBeVisible();
    await expect(page.locator('button').filter({ hasText: 'Business Executive' })).toBeVisible();
    await expect(page.locator('button').filter({ hasText: 'Quality Analyst' })).toBeVisible();
  });

  test('should navigate between job stages', async ({ page }) => {
    // Click on Build stage
    await page.locator('button').filter({ hasText: 'Build' }).first().click();
    
    // Check if Build stage is active
    await expect(page.locator('button.bg-primary').filter({ hasText: 'Build' })).toBeVisible();
    
    // Check if sub-screens are visible
    await expect(page.locator('button').filter({ hasText: 'Workflow Builder' })).toBeVisible();
  });

  test('should display the discover value screen', async ({ page }) => {
    // Check if the Discover Value screen content is visible
    await expect(page.locator('h2').filter({ hasText: 'Agentic Quality Platform' })).toBeVisible();
    
    // Check for key value propositions
    await expect(page.locator('text=/Process.*documents/')).toBeVisible();
    await expect(page.locator('text=/Reduce.*errors/')).toBeVisible();
  });

  test('should show project cards on discover screen', async ({ page }) => {
    // Check if project cards are visible
    await expect(page.locator('.border.rounded-lg').first()).toBeVisible();
    
    // Check for Medical Imaging Analysis project
    await expect(page.locator('text=Medical Imaging Analysis')).toBeVisible();
    
    // Check for View Workflow button
    await expect(page.locator('button').filter({ hasText: 'View Workflow' }).first()).toBeVisible();
  });

  test('should navigate to demo workflow canvas', async ({ page }) => {
    // Click View Workflow button
    await page.locator('button').filter({ hasText: 'View Workflow' }).first().click();
    
    // Check if Exit Demo button appears
    await expect(page.locator('button').filter({ hasText: 'Exit Demo' })).toBeVisible();
    
    // Check if demo navigation tabs are visible
    await expect(page.locator('button').filter({ hasText: 'Interactive Canvas' })).toBeVisible();
    await expect(page.locator('button').filter({ hasText: 'Workflow Intelligence' })).toBeVisible();
    await expect(page.locator('button').filter({ hasText: 'AI Agent Creation' })).toBeVisible();
  });

  test('should switch between personas', async ({ page }) => {
    // Open persona selector
    await page.locator('button').filter({ hasText: 'Operations Manager' }).click();
    
    // Switch to Data Scientist
    await page.locator('button').filter({ hasText: 'Data Scientist' }).nth(1).click();
    
    // Verify persona switched
    await expect(page.locator('button').filter({ hasText: 'Data Scientist' }).first()).toBeVisible();
  });

  test('should navigate to Build Workflow screen', async ({ page }) => {
    // Navigate to Build stage
    await page.locator('button').filter({ hasText: 'Build' }).first().click();
    
    // Click on Workflow Builder
    await page.locator('button').filter({ hasText: 'Workflow Builder' }).click();
    
    // Check if Build Workflow screen is displayed
    await expect(page.locator('h2').filter({ hasText: 'Workflow Builder' })).toBeVisible();
  });

  test('should navigate to Run Operations screen', async ({ page }) => {
    // Navigate to Run stage
    await page.locator('button').filter({ hasText: 'Run' }).first().click();
    
    // Click on Operations Dashboard
    await page.locator('button').filter({ hasText: 'Operations Dashboard' }).click();
    
    // Check if Operations Dashboard is displayed
    await expect(page.locator('h2').filter({ hasText: 'Operations Dashboard' })).toBeVisible();
  });

  test('should navigate to Improve Analytics screen', async ({ page }) => {
    // Navigate to Improve stage
    await page.locator('button').filter({ hasText: 'Improve' }).first().click();
    
    // Click on Analytics & Insights
    await page.locator('button').filter({ hasText: 'Analytics & Insights' }).click();
    
    // Check if Analytics screen is displayed
    await expect(page.locator('h2').filter({ hasText: 'Analytics & Performance' })).toBeVisible();
  });

  test('should show workflow nodes in demo canvas', async ({ page }) => {
    // Navigate to demo workflow
    await page.locator('button').filter({ hasText: 'View Workflow' }).first().click();
    
    // Wait for canvas to load
    await page.waitForTimeout(1000);
    
    // Check for workflow nodes
    await expect(page.locator('text=Medical Images')).toBeVisible();
    await expect(page.locator('text=Image Classifier')).toBeVisible();
    await expect(page.locator('text=Report Generator')).toBeVisible();
  });
});

test.describe('Responsive Design', () => {
  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    // Check if application loads on mobile
    await expect(page.locator('h1').filter({ hasText: 'Agentic Quality' })).toBeVisible();
  });

  test('should be responsive on tablet', async ({ page }) => {
    // Set tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');
    
    // Check if application loads on tablet
    await expect(page.locator('h1').filter({ hasText: 'Agentic Quality' })).toBeVisible();
  });
});

test.describe('Error Handling', () => {
  test('should handle navigation errors gracefully', async ({ page }) => {
    // Try to navigate to a non-existent route
    await page.goto('/#/non-existent-route');
    
    // Should still show the application
    await expect(page.locator('h1').filter({ hasText: 'Agentic Quality' })).toBeVisible();
  });
});

test.describe('Performance', () => {
  test('should load within acceptable time', async ({ page }) => {
    const startTime = Date.now();
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const loadTime = Date.now() - startTime;
    
    // Should load within 3 seconds
    expect(loadTime).toBeLessThan(3000);
  });
});