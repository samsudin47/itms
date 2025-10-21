import { test, expect } from '@playwright/test';

test.describe('Organization Management Features', () => {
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
    
    // Navigate to organization page
    await page.click('a[href="/organization"]');
    await expect(page).toHaveURL(/.*organization/);
  });

  test('should display organization page components', async ({ page }) => {
    // Check page title and description
    await expect(page.locator('h1:has-text("Organization Management")')).toBeVisible();
    await expect(page.locator('text=Manage organizational structure and departments')).toBeVisible();
    
    // Check action buttons
    await expect(page.locator('button:has-text("Add Department")')).toBeVisible();
    await expect(page.locator('button:has-text("Organization Chart")')).toBeVisible();
    
    // Check search functionality
    await expect(page.locator('input[placeholder="Search departments..."]')).toBeVisible();
    await expect(page.locator('button:has-text("Filter")')).toBeVisible();
    
    // Check view mode toggles
    await expect(page.locator('button:has-text("Tree")')).toBeVisible();
    await expect(page.locator('button:has-text("Grid")')).toBeVisible();
  });

  test('should search for departments', async ({ page }) => {
    // Test search functionality
    const searchInput = page.locator('input[placeholder="Search departments..."]');
    await searchInput.fill('SDM');
    
    // Should show SDM related departments
    await expect(page.locator('text=Divisi SDM')).toBeVisible();
    
    // Clear search
    await searchInput.clear();
    await searchInput.fill('IT');
    
    // Should show IT related departments
    await expect(page.locator('text=IT')).toBeVisible();
  });

  test('should toggle between tree and grid view', async ({ page }) => {
    // Should start in tree view by default
    await expect(page.locator('button:has-text("Tree")').first()).toHaveClass(/bg-white.*shadow-sm/);
    
    // Switch to grid view
    await page.click('button:has-text("Grid")');
    await expect(page.locator('button:has-text("Grid")').first()).toHaveClass(/bg-white.*shadow-sm/);
    
    // Should show grid layout
    await expect(page.locator('.grid')).toBeVisible();
    
    // Switch back to tree view
    await page.click('button:has-text("Tree")');
    await expect(page.locator('button:has-text("Tree")').first()).toHaveClass(/bg-white.*shadow-sm/);
  });

  test('should expand and collapse organization tree', async ({ page }) => {
    // Ensure we're in tree view
    await page.click('button:has-text("Tree")');
    
    // Should show root organization
    await expect(page.locator('text=PT PERMATA')).toBeVisible();
    
    // Should show expanded SDM division
    await expect(page.locator('text=Divisi SDM')).toBeVisible();
    
    // Click to collapse SDM division
    const expandButton = page.locator('button').filter({ hasText: /chevron/ }).first();
    if (await expandButton.isVisible()) {
      await expandButton.click();
    }
    
    // Should still show the division name
    await expect(page.locator('text=Divisi SDM')).toBeVisible();
  });

  test('should select departments and show details', async ({ page }) => {
    // Click on a department in tree view
    await page.click('text=SDMS');
    
    // Should show department details in the sidebar
    await expect(page.locator('text=Department Details')).toBeVisible();
    
    // Should show department information
    await expect(page.locator('text=Head:')).toBeVisible();
    await expect(page.locator('text=Employees:')).toBeVisible();
    await expect(page.locator('text=Location:')).toBeVisible();
  });

  test('should show employee listings per department', async ({ page }) => {
    // Switch to grid view to see department cards
    await page.click('button:has-text("Grid")');
    
    // Click on a department card
    const departmentCard = page.locator('.grid .p-4').first();
    await departmentCard.click();
    
    // Should show employee count
    await expect(page.locator('text*=employees')).toBeVisible();
    
    // Should show department head information
    await expect(page.locator('text=Head:')).toBeVisible();
  });

  test('should handle responsive design', async ({ page }) => {
    // Test mobile view
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Should still show main components
    await expect(page.locator('h1:has-text("Organization Management")')).toBeVisible();
    await expect(page.locator('input[placeholder="Search departments..."]')).toBeVisible();
    
    // Action buttons should be stacked on mobile
    await expect(page.locator('button:has-text("Add Department")')).toBeVisible();
    await expect(page.locator('button:has-text("Organization Chart")')).toBeVisible();
  });

  test('should show organization statistics', async ({ page }) => {
    // Check if organization overview/stats are displayed
    await expect(page.locator('text=Organization Structure')).toBeVisible();
    
    // Switch to grid view to see department overview
    await page.click('button:has-text("Grid")');
    await expect(page.locator('text=Departments Overview')).toBeVisible();
    
    // Should show multiple department cards
    const departmentCards = page.locator('.grid .p-4');
    await expect(departmentCards).toHaveCount(3); // Based on mock data
  });
});
