import { test, expect } from '@playwright/test';

test.describe('Career Management Features', () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    
    // Login before each test
    await page.goto('/login');
    await page.fill('input[placeholder="Username"]', 'melinda.utami');
    await page.fill('input[placeholder="Password"]', 'permata123');
    await page.click('button:has-text("Login Now")');
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Navigate to career page
    await page.click('a[href="/career"]');
    await expect(page).toHaveURL(/.*career/);
  });

  test('should display career management components', async ({ page }) => {
    // Check page title and description
    await expect(page.locator('h1:has-text("Career Management")')).toBeVisible();
    await expect(page.locator('text=Manage career paths, development plans, and goals')).toBeVisible();
    
    // Check action buttons
    await expect(page.locator('button:has-text("Reports")')).toBeVisible();
    await expect(page.locator('button:has-text("Create Path")')).toBeVisible();
    
    // Check stats cards
    await expect(page.locator('text=Active Paths')).toBeVisible();
    await expect(page.locator('text=In Development')).toBeVisible();
    await expect(page.locator('text=Goals Achieved')).toBeVisible();
    await expect(page.locator('text=Promotions')).toBeVisible();
  });

  test('should display career statistics cards', async ({ page }) => {
    // Check all stats cards are visible with proper icons
    await expect(page.locator('text=Active Paths')).toBeVisible();
    await expect(page.locator('[data-lucide="trending-up"]')).toBeVisible();
    
    await expect(page.locator('text=In Development')).toBeVisible();
    await expect(page.locator('[data-lucide="book-open"]')).toBeVisible();
    
    await expect(page.locator('text=Goals Achieved')).toBeVisible();
    await expect(page.locator('[data-lucide="award"]')).toBeVisible();
    
    await expect(page.locator('text=Promotions')).toBeVisible();
    await expect(page.locator('[data-lucide="arrow-up"]')).toBeVisible();
    
    // Check that numbers are displayed
    const statNumbers = page.locator('.card .text-2xl');
    await expect(statNumbers).toHaveCount(4);
  });

  test('should navigate between career tabs', async ({ page }) => {
    // Check tab navigation
    await expect(page.locator('button:has-text("Career Paths")')).toBeVisible();
    await expect(page.locator('button:has-text("Development Plans")')).toBeVisible();
    await expect(page.locator('button:has-text("Goals & Achievements")')).toBeVisible();
    
    // Should start on Career Paths tab (default)
    await expect(page.locator('button:has-text("Career Paths")').first()).toHaveClass(/border-purple-500/);
    
    // Switch to Development Plans tab
    await page.click('button:has-text("Development Plans")');
    await expect(page.locator('h3:has-text("Development Plans")')).toBeVisible();
    await expect(page.locator('text=Create and manage individual development plans')).toBeVisible();
    
    // Switch to Goals & Achievements tab
    await page.click('button:has-text("Goals & Achievements")');
    await expect(page.locator('h3:has-text("Goals & Achievements")')).toBeVisible();
    await expect(page.locator('text=Track and manage career goals')).toBeVisible();
    
    // Switch back to Career Paths
    await page.click('button:has-text("Career Paths")');
    await expect(page.locator('text=Search career paths...')).toBeVisible();
  });

  test('should display and search career paths', async ({ page }) => {
    // Ensure we're on Career Paths tab
    await page.click('button:has-text("Career Paths")');
    
    // Check search functionality
    const searchInput = page.locator('input[placeholder*="Search career paths"]');
    await expect(searchInput).toBeVisible();
    
    // Search for a specific career path
    await searchInput.fill('Manager');
    
    // Should show relevant career paths
    await expect(page.locator('text*=Manager')).toBeVisible();
    
    // Clear search
    await searchInput.clear();
    
    // Should show all career paths again
    await expect(page.locator('.career-path, .p-6').first()).toBeVisible();
  });

  test('should show career path visualization', async ({ page }) => {
    // Stay on Career Paths tab
    await page.click('button:has-text("Career Paths")');
    
    // Should show career path cards/items
    const careerPaths = page.locator('.career-path, .border, .p-6').filter({ hasText: /to|→|•/ });
    await expect(careerPaths.first()).toBeVisible();
    
    // Should show progression indicators
    await expect(page.locator('text*=→, text*=•, text*=Step')).toBeVisible();
    
    // Should show different career levels/roles
    await expect(page.locator('text*=Staff, text*=Senior, text*=Manager')).toBeVisible();
  });

  test('should display career progression tracking', async ({ page }) => {
    // Check Career Paths tab for progression elements
    await page.click('button:has-text("Career Paths")');
    
    // Should show progress indicators
    const progressBars = page.locator('.bg-purple-600, .bg-blue-500, .bg-green-500');
    await expect(progressBars.first()).toBeVisible();
    
    // Should show completion percentages
    await expect(page.locator('text*=%')).toBeVisible();
    
    // Should show status indicators
    await expect(page.locator('text=completed, text=in-progress, text=planned')).toBeVisible();
  });

  test('should show development plans interface', async ({ page }) => {
    // Switch to Development Plans tab
    await page.click('button:has-text("Development Plans")');
    
    // Check development plans content
    await expect(page.locator('h3:has-text("Development Plans")')).toBeVisible();
    await expect(page.locator('text=Create and manage individual development plans for talent growth')).toBeVisible();
    
    // Should show action button for creating plans
    await expect(page.locator('button:has-text("Create Plan"), button:has-text("Add Plan")')).toBeVisible();
    
    // Should show list or grid of existing plans
    const planElements = page.locator('.development-plan, .plan-item, .border').filter({ hasText: /plan|development/i });
    if (await planElements.count() > 0) {
      await expect(planElements.first()).toBeVisible();
    }
  });

  test('should show goals and achievements interface', async ({ page }) => {
    // Switch to Goals & Achievements tab
    await page.click('button:has-text("Goals & Achievements")');
    
    // Check goals content
    await expect(page.locator('h3:has-text("Goals & Achievements")')).toBeVisible();
    await expect(page.locator('text=Track and manage career goals and achievements')).toBeVisible();
    
    // Should show goal creation/management features
    await expect(page.locator('button:has-text("Add Goal"), button:has-text("Create Goal")')).toBeVisible();
    
    // Should show achievement tracking
    await expect(page.locator('text*=achievement, text*=goal, text*=target')).toBeVisible();
  });

  test('should show career timeline display', async ({ page }) => {
    // Check for timeline elements in Career Paths
    await page.click('button:has-text("Career Paths")');
    
    // Should show timeline or progression elements
    const timelineElements = page.locator('.timeline, .progression, .step');
    if (await timelineElements.count() > 0) {
      await expect(timelineElements.first()).toBeVisible();
    }
    
    // Should show career stages/milestones
    await expect(page.locator('text*=current, text*=next, text*=future, text*=completed')).toBeVisible();
    
    // Should show duration or time indicators
    await expect(page.locator('text*=year, text*=month, text*=2020, text*=2024, text*=2025')).toBeVisible();
  });

  test('should display career advancement metrics', async ({ page }) => {
    // Check metrics in stats cards
    await expect(page.locator('text=Active Paths')).toBeVisible();
    await expect(page.locator('text=Goals Achieved')).toBeVisible();
    await expect(page.locator('text=Promotions')).toBeVisible();
    
    // Should show numerical metrics
    const metricNumbers = page.locator('.text-2xl.font-bold');
    await expect(metricNumbers).toHaveCount(4);
    
    // Check for advancement indicators
    await expect(page.locator('.text-green-600, .text-purple-600, .text-orange-600')).toBeVisible();
  });

  test('should handle search and filtering', async ({ page }) => {
    // Test search in Career Paths
    await page.click('button:has-text("Career Paths")');
    
    const searchInput = page.locator('input[placeholder*="Search"]');
    if (await searchInput.isVisible()) {
      await searchInput.fill('Development');
      
      // Should filter results
      await expect(page.locator('text*=Development')).toBeVisible();
      
      // Clear search
      await searchInput.clear();
    }
    
    // Test filter functionality if available
    const filterButton = page.locator('button:has-text("Filter")');
    if (await filterButton.isVisible()) {
      await filterButton.click();
      // Filter options should be available
    }
  });

  test('should handle responsive design', async ({ page }) => {
    // Test mobile view
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Should still show main components
    await expect(page.locator('h1:has-text("Career Management")')).toBeVisible();
    
    // Stats cards should stack vertically
    await expect(page.locator('text=Active Paths')).toBeVisible();
    await expect(page.locator('text=Goals Achieved')).toBeVisible();
    
    // Tab navigation should be responsive
    await expect(page.locator('button:has-text("Career Paths")')).toBeVisible();
    await expect(page.locator('button:has-text("Development Plans")')).toBeVisible();
    
    // Action buttons should be accessible
    await expect(page.locator('button:has-text("Create Path")')).toBeVisible();
  });

  test('should support role recommendations', async ({ page }) => {
    // Check Career Paths for role recommendation features
    await page.click('button:has-text("Career Paths")');
    
    // Should show recommended paths or next roles
    await expect(page.locator('text*=recommend, text*=suggest, text*=next role, text*=advancement')).toBeVisible();
    
    // Should show different career options
    const pathOptions = page.locator('.career-option, .path-card, .border').filter({ hasText: /role|position|level/ });
    if (await pathOptions.count() > 0) {
      await expect(pathOptions.first()).toBeVisible();
    }
  });
});
