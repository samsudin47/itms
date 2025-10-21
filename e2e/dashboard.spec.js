import { test, expect } from '@playwright/test';

test.describe('Dashboard Features', () => {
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
  });

  test('should display dashboard components', async ({ page }) => {
    // Check welcome section
    await expect(page.locator('text=Welcome Back')).toBeVisible();
    await expect(page.locator('text=MELINDA RIZKI UTAMI')).toBeVisible();
    
    // Check performance stats
    await expect(page.locator('text=85%')).toBeVisible();
    await expect(page.locator('text=My Performance')).toBeVisible();
    
    // Check announcements
    await expect(page.locator('text=Announcement')).toBeVisible();
    await expect(page.locator('text*=Talent Event 2025')).toBeVisible();
    
    // Check timeline
    await expect(page.locator('text=Timeline')).toBeVisible();
  });

  test('should navigate through sidebar', async ({ page }) => {
    // Test Profile navigation
    await page.click('text=Profile');
    await expect(page).toHaveURL(/.*profile/);
    await expect(page.locator('text=Personal Information')).toBeVisible();
    
    // Test Dashboard navigation
    await page.click('text=Home');
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.locator('text=Welcome Back')).toBeVisible();
  });

  test('should work on mobile viewport', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Check if mobile menu button is visible
    await expect(page.locator('button').first()).toBeVisible();
    
    // Click mobile menu button to open sidebar
    await page.locator('button').first().click();
    
    // Check if sidebar is visible
    await expect(page.locator('text=PERMATA')).toBeVisible();
  });

  test('should logout successfully', async ({ page }) => {
    // Click logout button
    await page.click('text=Log Out');
    
    // Should redirect to login page
    await expect(page).toHaveURL(/.*login/);
    await expect(page.locator('text=WELCOME TO PERMATA')).toBeVisible();
  });
});
