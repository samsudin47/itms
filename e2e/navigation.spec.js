import { test, expect } from '@playwright/test';

test.describe('Navigation and Layout Features', () => {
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

  test('should display main navigation components', async ({ page }) => {
    // Check sidebar navigation
    await expect(page.locator('nav, .sidebar')).toBeVisible();
    
    // Check main navigation links
    await expect(page.locator('a[href="/dashboard"]')).toBeVisible();
    await expect(page.locator('a[href="/profile"]')).toBeVisible();
    await expect(page.locator('a[href="/organization"]')).toBeVisible();
    await expect(page.locator('a[href="/talent"]')).toBeVisible();
    await expect(page.locator('a[href="/career"]')).toBeVisible();
    
    // Check logout functionality
    await expect(page.locator('button:has-text("Logout"), a:has-text("Logout")')).toBeVisible();
  });

  test('should navigate to all main pages', async ({ page }) => {
    // Test navigation to Dashboard
    await page.click('a[href="/dashboard"]');
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.locator('h1:has-text("Welcome Back"), text=Welcome Back')).toBeVisible();
    
    // Test navigation to Profile
    await page.click('a[href="/profile"]');
    await expect(page).toHaveURL(/.*profile/);
    await expect(page.locator('h1:has-text("My Profile")')).toBeVisible();
    
    // Test navigation to Organization
    await page.click('a[href="/organization"]');
    await expect(page).toHaveURL(/.*organization/);
    await expect(page.locator('h1:has-text("Organization Management")')).toBeVisible();
    
    // Test navigation to Talent
    await page.click('a[href="/talent"]');
    await expect(page).toHaveURL(/.*talent/);
    await expect(page.locator('h1:has-text("Talent Management")')).toBeVisible();
    
    // Test navigation to Career
    await page.click('a[href="/career"]');
    await expect(page).toHaveURL(/.*career/);
    await expect(page.locator('h1:has-text("Career Management")')).toBeVisible();
  });

  test('should highlight active navigation item', async ({ page }) => {
    // Dashboard should be active by default
    const dashboardLink = page.locator('a[href="/dashboard"]');
    await expect(dashboardLink).toHaveClass(/active|bg-purple|text-purple|border-purple/);
    
    // Navigate to Profile and check active state
    await page.click('a[href="/profile"]');
    const profileLink = page.locator('a[href="/profile"]');
    await expect(profileLink).toHaveClass(/active|bg-purple|text-purple|border-purple/);
    
    // Navigate to Organization and check active state
    await page.click('a[href="/organization"]');
    const orgLink = page.locator('a[href="/organization"]');
    await expect(orgLink).toHaveClass(/active|bg-purple|text-purple|border-purple/);
  });

  test('should handle mobile navigation', async ({ page }) => {
    // Switch to mobile view
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Check for mobile menu button/hamburger
    const mobileMenuButton = page.locator('button[aria-label*="menu"], .menu-toggle, .hamburger');
    if (await mobileMenuButton.isVisible()) {
      await mobileMenuButton.click();
      
      // Navigation should be visible after clicking
      await expect(page.locator('nav, .sidebar')).toBeVisible();
      
      // Test mobile navigation
      await page.click('a[href="/profile"]');
      await expect(page).toHaveURL(/.*profile/);
    } else {
      // If no mobile menu button, navigation should still be accessible
      await expect(page.locator('a[href="/dashboard"]')).toBeVisible();
      await expect(page.locator('a[href="/profile"]')).toBeVisible();
    }
  });

  test('should show user information in sidebar', async ({ page }) => {
    // Check user profile information in sidebar
    await expect(page.locator('text=MELINDA RIZKI UTAMI')).toBeVisible();
    await expect(page.locator('text=Kepala Seksi')).toBeVisible();
    
    // Check user avatar/photo
    await expect(page.locator('img[alt*="Profile"], .profile-photo, .avatar')).toBeVisible();
    
    // Check user role/department
    await expect(page.locator('text=SDMS')).toBeVisible();
  });

  test('should handle logout functionality', async ({ page }) => {
    // Click logout button
    await page.click('button:has-text("Logout"), a:has-text("Logout")');
    
    // Should redirect to login page
    await expect(page).toHaveURL(/.*login/);
    
    // Should show login form
    await expect(page.locator('text=WELCOME TO PERMATA')).toBeVisible();
    await expect(page.locator('input[placeholder="Username"]')).toBeVisible();
    
    // Should not be able to access protected routes
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/.*login/);
  });

  test('should show navigation icons', async ({ page }) => {
    // Check for navigation icons using Lucide icons or similar
    await expect(page.locator('[data-lucide="home"], [data-lucide="layout-dashboard"]')).toBeVisible();
    await expect(page.locator('[data-lucide="user"]')).toBeVisible();
    await expect(page.locator('[data-lucide="building"], [data-lucide="users"]')).toBeVisible();
    await expect(page.locator('[data-lucide="star"], [data-lucide="award"]')).toBeVisible();
    await expect(page.locator('[data-lucide="trending-up"], [data-lucide="target"]')).toBeVisible();
  });

  test('should maintain navigation state across page refreshes', async ({ page }) => {
    // Navigate to a specific page
    await page.click('a[href="/talent"]');
    await expect(page).toHaveURL(/.*talent/);
    
    // Refresh the page
    await page.reload();
    
    // Should stay on the same page
    await expect(page).toHaveURL(/.*talent/);
    await expect(page.locator('h1:has-text("Talent Management")')).toBeVisible();
    
    // Navigation should still be functional
    await expect(page.locator('a[href="/dashboard"]')).toBeVisible();
  });

  test('should handle deep linking', async ({ page }) => {
    // Test direct navigation to specific pages
    await page.goto('/organization');
    await expect(page).toHaveURL(/.*organization/);
    await expect(page.locator('h1:has-text("Organization Management")')).toBeVisible();
    
    await page.goto('/talent');
    await expect(page).toHaveURL(/.*talent/);
    await expect(page.locator('h1:has-text("Talent Management")')).toBeVisible();
    
    await page.goto('/career');
    await expect(page).toHaveURL(/.*career/);
    await expect(page.locator('h1:has-text("Career Management")')).toBeVisible();
  });

  test('should redirect invalid routes', async ({ page }) => {
    // Test invalid route
    await page.goto('/invalid-route');
    
    // Should redirect to dashboard or show 404
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.locator('text=Welcome Back')).toBeVisible();
  });

  test('should show breadcrumbs or page indicators', async ({ page }) => {
    // Check for breadcrumbs or page indicators
    const breadcrumbs = page.locator('.breadcrumb, .page-indicator, .current-page');
    if (await breadcrumbs.count() > 0) {
      await expect(breadcrumbs.first()).toBeVisible();
    }
    
    // Page titles should indicate current location
    await page.click('a[href="/profile"]');
    await expect(page.locator('h1:has-text("My Profile")')).toBeVisible();
    
    await page.click('a[href="/organization"]');
    await expect(page.locator('h1:has-text("Organization Management")')).toBeVisible();
  });

  test('should maintain responsive layout across pages', async ({ page }) => {
    const pages = [
      { path: '/dashboard', title: 'Welcome Back' },
      { path: '/profile', title: 'My Profile' },
      { path: '/organization', title: 'Organization Management' },
      { path: '/talent', title: 'Talent Management' },
      { path: '/career', title: 'Career Management' }
    ];
    
    for (const pageInfo of pages) {
      // Test desktop view
      await page.setViewportSize({ width: 1200, height: 800 });
      await page.goto(pageInfo.path);
      await expect(page.locator(`h1:has-text("${pageInfo.title}"), text=${pageInfo.title}`)).toBeVisible();
      
      // Test tablet view
      await page.setViewportSize({ width: 768, height: 1024 });
      await expect(page.locator(`h1:has-text("${pageInfo.title}"), text=${pageInfo.title}`)).toBeVisible();
      
      // Test mobile view
      await page.setViewportSize({ width: 375, height: 667 });
      await expect(page.locator(`h1:has-text("${pageInfo.title}"), text=${pageInfo.title}`)).toBeVisible();
    }
  });

  test('should handle keyboard navigation', async ({ page }) => {
    // Test Tab navigation through menu items
    await page.keyboard.press('Tab');
    
    // Should be able to navigate to menu items
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
    
    // Test Enter key on navigation items
    await page.keyboard.press('Enter');
    
    // Should navigate to the focused item
    // (This test might need adjustment based on actual focus management)
  });
});
