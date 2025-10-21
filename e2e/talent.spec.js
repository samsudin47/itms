import { test, expect } from '@playwright/test';

test.describe('Talent Management Features', () => {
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
    
    // Navigate to talent page
    await page.click('a[href="/talent"]');
    await expect(page).toHaveURL(/.*talent/);
  });

  test('should display talent management components', async ({ page }) => {
    // Check page title and description
    await expect(page.locator('h1:has-text("Talent Management")')).toBeVisible();
    await expect(page.locator('text=Manage talent profiles, performance, and development')).toBeVisible();
    
    // Check action buttons
    await expect(page.locator('button:has-text("Export")')).toBeVisible();
    await expect(page.locator('button:has-text("Add Talent")')).toBeVisible();
    
    // Check stats cards
    await expect(page.locator('text=Total Talents')).toBeVisible();
    await expect(page.locator('text=High Performers')).toBeVisible();
  });

  test('should display talent statistics cards', async ({ page }) => {
    // Check all stats cards are visible
    await expect(page.locator('text=Total Talents')).toBeVisible();
    await expect(page.locator('text=High Performers')).toBeVisible();
    
    // Check that numbers are displayed
    const talentCards = page.locator('.card .text-2xl');
    await expect(talentCards.first()).toBeVisible();
    
    // Check icons are present
    await expect(page.locator('[data-lucide="users"]')).toBeVisible();
    await expect(page.locator('[data-lucide="award"]')).toBeVisible();
  });

  test('should search and filter talents', async ({ page }) => {
    // Test search functionality
    const searchInput = page.locator('input[placeholder*="Search"]');
    await searchInput.fill('Melinda');
    
    // Should show matching results
    await expect(page.locator('text=Melinda Rizki Utami')).toBeVisible();
    
    // Test department filter
    const departmentSelect = page.locator('select').first();
    await departmentSelect.selectOption('SDMS');
    
    // Should filter by department
    await expect(page.locator('text=SDMS')).toBeVisible();
    
    // Clear search
    await searchInput.clear();
    
    // Test level filter
    const levelSelect = page.locator('select').nth(1);
    await levelSelect.selectOption('Manager');
    
    // Should filter by level
    await expect(page.locator('text=Manager')).toBeVisible();
  });

  test('should toggle between grid and list view', async ({ page }) => {
    // Check view toggle buttons
    await expect(page.locator('button').filter({ hasText: /grid/i })).toBeVisible();
    await expect(page.locator('button').filter({ hasText: /list/i })).toBeVisible();
    
    // Should start in grid view by default
    await expect(page.locator('.grid')).toBeVisible();
    
    // Switch to list view
    await page.click('button').filter({ hasText: /list/i });
    
    // Should show list layout (table)
    await expect(page.locator('table')).toBeVisible();
    await expect(page.locator('th:has-text("Name")')).toBeVisible();
    await expect(page.locator('th:has-text("Position")')).toBeVisible();
    await expect(page.locator('th:has-text("Department")')).toBeVisible();
    await expect(page.locator('th:has-text("Performance")')).toBeVisible();
    
    // Switch back to grid view
    await page.click('button').filter({ hasText: /grid/i });
    await expect(page.locator('.grid')).toBeVisible();
  });

  test('should show talent details modal', async ({ page }) => {
    // Click on a talent card/row to view details
    await page.click('text=Melinda Rizki Utami');
    
    // Should open talent details modal
    await expect(page.locator('text=Talent Profile')).toBeVisible();
    
    // Check talent information is displayed
    await expect(page.locator('text=Melinda Rizki Utami')).toBeVisible();
    await expect(page.locator('text=Kepala Seksi')).toBeVisible();
    
    // Check tabs in the modal
    await expect(page.locator('button:has-text("Overview")')).toBeVisible();
    await expect(page.locator('button:has-text("Skills")')).toBeVisible();
    await expect(page.locator('button:has-text("Performance")')).toBeVisible();
    await expect(page.locator('button:has-text("Goals")')).toBeVisible();
    
    // Test tab switching
    await page.click('button:has-text("Skills")');
    await expect(page.locator('text=Skills & Competencies')).toBeVisible();
    
    await page.click('button:has-text("Performance")');
    await expect(page.locator('text=Performance Metrics')).toBeVisible();
    
    await page.click('button:has-text("Goals")');
    await expect(page.locator('text=Goals & Development')).toBeVisible();
    
    // Close modal
    await page.click('button').filter({ hasText: /×|close/i }).first();
  });

  test('should display performance tracking', async ({ page }) => {
    // Open talent details
    await page.click('text=Melinda Rizki Utami');
    
    // Go to performance tab
    await page.click('button:has-text("Performance")');
    
    // Should show performance metrics
    await expect(page.locator('text=Performance Metrics')).toBeVisible();
    await expect(page.locator('text=85%')).toBeVisible(); // Performance score
    
    // Should show performance indicators
    await expect(page.locator('text=Current Performance')).toBeVisible();
    await expect(page.locator('text=Performance Trend')).toBeVisible();
  });

  test('should show skills assessment interface', async ({ page }) => {
    // Open talent details
    await page.click('text=Melinda Rizki Utami');
    
    // Go to skills tab
    await page.click('button:has-text("Skills")');
    
    // Should show skills section
    await expect(page.locator('text=Skills & Competencies')).toBeVisible();
    
    // Should show skill categories
    await expect(page.locator('text=Leadership')).toBeVisible();
    await expect(page.locator('text=Project Management')).toBeVisible();
    
    // Should show skill levels/ratings
    const skillBars = page.locator('.bg-purple-600, .bg-blue-600, .bg-green-600');
    await expect(skillBars.first()).toBeVisible();
  });

  test('should display goals and development tracking', async ({ page }) => {
    // Open talent details
    await page.click('text=Melinda Rizki Utami');
    
    // Go to goals tab
    await page.click('button:has-text("Goals")');
    
    // Should show goals section
    await expect(page.locator('text=Goals & Development')).toBeVisible();
    
    // Should show current goals
    await expect(page.locator('text=Complete MBA Program')).toBeVisible();
    await expect(page.locator('text=Implement AI-based HR Analytics')).toBeVisible();
    
    // Should show progress indicators
    const progressBars = page.locator('[style*="width"]');
    await expect(progressBars.first()).toBeVisible();
  });

  test('should handle responsive design', async ({ page }) => {
    // Test mobile view
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Should still show main components
    await expect(page.locator('h1:has-text("Talent Management")')).toBeVisible();
    
    // Stats cards should stack vertically
    await expect(page.locator('text=Total Talents')).toBeVisible();
    
    // Action buttons should be accessible
    await expect(page.locator('button:has-text("Add Talent")')).toBeVisible();
    
    // Grid should be responsive
    await expect(page.locator('.grid')).toBeVisible();
  });

  test('should show talent performance analytics', async ({ page }) => {
    // Check performance statistics in cards
    await expect(page.locator('text=High Performers')).toBeVisible();
    
    // Numbers should be displayed
    const performanceCards = page.locator('.card .text-2xl');
    await expect(performanceCards).toHaveCount(4); // Based on the 4 stats cards
    
    // Check color coding for performance levels
    const performanceScores = page.locator('.text-green-600, .text-blue-600, .text-yellow-600');
    await expect(performanceScores.first()).toBeVisible();
  });

  test('should support talent data export', async ({ page }) => {
    // Check export button
    await expect(page.locator('button:has-text("Export")')).toBeVisible();
    
    // Click export button (should be clickable)
    await page.click('button:has-text("Export")');
    
    // Note: In a real app, this might download a file or show export options
    // For now, we just verify the button is functional
  });
});
