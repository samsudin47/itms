import { test, expect } from '@playwright/test';

test.describe('Career Management UI Improvements', () => {
  test.beforeEach(async ({ page }) => {
    // Set longer timeout for slow loading
    test.setTimeout(60000);
    
    // Clear localStorage before each test
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    
    // Login before each test
    await page.goto('/login');
    await page.waitForSelector('input[placeholder="Username"]', { timeout: 10000 });
    await page.fill('input[placeholder="Username"]', 'melinda.utami');
    await page.fill('input[placeholder="Password"]', 'permata123');
    await page.click('button:has-text("Login Now")');
    await page.waitForURL(/.*dashboard/, { timeout: 10000 });
    
    // Navigate to career page
    await page.click('a[href="/career"]');
    await page.waitForURL(/.*career/, { timeout: 10000 });
  });

  test('should display improved career page layout', async ({ page }) => {
    // Check main title and structure
    await expect(page.locator('h1:has-text("Career Management")')).toBeVisible();
    await expect(page.locator('text=Manage career paths, development plans, and goals')).toBeVisible();
    
    // Check improved stats cards with gradients
    await expect(page.locator('.card').first()).toBeVisible();
    await expect(page.locator('text=Active Paths')).toBeVisible();
    await expect(page.locator('text=In Development')).toBeVisible();
    await expect(page.locator('text=Goals Achieved')).toBeVisible();
    await expect(page.locator('text=Promotions')).toBeVisible();
    
    // Check improved tab navigation
    await expect(page.locator('button:has-text("Career Paths")')).toBeVisible();
    await expect(page.locator('button:has-text("Development Plans")')).toBeVisible();
    await expect(page.locator('button:has-text("Goals & Achievements")')).toBeVisible();
    
    // Take screenshot to verify visual improvements
    await page.screenshot({ path: 'test-results/career-ui-improvements.png' });
  });

  test('should display enhanced career path cards', async ({ page }) => {
    // Check search functionality
    await expect(page.locator('input[placeholder*="Search career paths"]')).toBeVisible();
    
    // Check career path cards exist and have improved styling
    const careerPathCards = page.locator('.card').filter({ hasText: 'Career Progression' });
    await expect(careerPathCards.first()).toBeVisible();
    
    // Check career path visualization elements
    await expect(page.locator('text=Career Progression')).toBeVisible();
    await expect(page.locator('text=Career Levels')).toBeVisible();
    
    // Take screenshot of career paths section
    await page.screenshot({ path: 'test-results/career-paths-enhanced.png' });
  });

  test('should show career path details sidebar', async ({ page }) => {
    // Click on a career path to select it
    const firstCareerPath = page.locator('.card').filter({ hasText: 'Career Progression' }).first();
    if (await firstCareerPath.isVisible()) {
      await firstCareerPath.click();
      
      // Check if sidebar details appear
      await expect(page.locator('text=Career Path Details')).toBeVisible();
      await expect(page.locator('text=Overview')).toBeVisible();
      await expect(page.locator('text=Required Skills')).toBeVisible();
    }
    
    // Take screenshot of selected state
    await page.screenshot({ path: 'test-results/career-path-details.png' });
  });

  test('should display goals tab with improved layout', async ({ page }) => {
    // Click on Goals & Achievements tab
    await page.click('button:has-text("Goals & Achievements")');
    
    // Check goals section
    await expect(page.locator('text=Individual Goals & Achievements')).toBeVisible();
    
    // Check if there are any talent goal cards
    const goalCards = page.locator('.card').filter({ hasText: 'Career Goals' });
    if (await goalCards.count() > 0) {
      await expect(goalCards.first()).toBeVisible();
      await expect(page.locator('text=Progress')).toBeVisible();
    }
    
    // Take screenshot of goals section
    await page.screenshot({ path: 'test-results/career-goals-improved.png' });
  });

  test('should be responsive on mobile', async ({ page, browserName }) => {
    if (browserName === 'chromium') {
      // Set mobile viewport
      await page.setViewportSize({ width: 375, height: 667 });
      
      // Check if layout adapts to mobile
      await expect(page.locator('h1:has-text("Career Management")')).toBeVisible();
      
      // Check if stats cards stack properly on mobile
      const statsCards = page.locator('.card').filter({ hasText: 'Active Paths' });
      await expect(statsCards).toBeVisible();
      
      // Take mobile screenshot
      await page.screenshot({ path: 'test-results/career-mobile-responsive.png' });
    }
  });
});
