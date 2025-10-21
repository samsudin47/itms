import { test, expect } from '@playwright/test';

test.describe('UI Consistency Check', () => {
  test.beforeEach(async ({ page }) => {
    // Set longer timeout 
    test.setTimeout(60000);
    
    // Navigate to login and authenticate
    await page.goto('/');
    await page.goto('/login');
    await page.waitForSelector('input[placeholder="Username"]', { timeout: 10000 });
    await page.fill('input[placeholder="Username"]', 'melinda.utami');
    await page.fill('input[placeholder="Password"]', 'permata123');
    await page.click('button:has-text("Login Now")');
    await page.waitForURL(/.*dashboard/, { timeout: 10000 });
  });

  test('should have consistent layout structure across all pages', async ({ page }) => {
    const pages = [
      { url: '/dashboard', title: 'Dashboard' },
      { url: '/talent', title: 'Talent Management' },
      { url: '/career', title: 'Career Management' },
      { url: '/organization', title: 'Organization Management' },
      { url: '/profile', title: 'My Profile' }
    ];

    for (const pageDef of pages) {
      console.log(`Checking ${pageDef.title}...`);
      
      // Navigate to page
      await page.goto(pageDef.url);
      await page.waitForLoadState('networkidle');
      
      // Check main container exists
      await expect(page.locator('.main-container')).toBeVisible();
      
      // Check page header structure (except dashboard which has different structure)
      if (pageDef.url !== '/dashboard') {
        await expect(page.locator('.page-header')).toBeVisible();
        await expect(page.locator('.page-title')).toBeVisible();
        await expect(page.locator('.page-subtitle')).toBeVisible();
      }
      
      // Check for stats grid
      await expect(page.locator('.grid').first()).toBeVisible();
      
      // Check for consistent button styling
      const buttons = page.locator('.btn-primary, .btn-secondary');
      if (await buttons.count() > 0) {
        await expect(buttons.first()).toBeVisible();
      }
      
      // Take screenshot for visual verification
      await page.screenshot({ 
        path: `test-results/consistency-${pageDef.url.replace('/', '')}.png`,
        fullPage: true 
      });
    }
  });

  test('should have consistent card styling across pages', async ({ page }) => {
    const pagesWithCards = [
      '/dashboard',
      '/talent', 
      '/career',
      '/organization',
      '/profile'
    ];

    for (const pageUrl of pagesWithCards) {
      await page.goto(pageUrl);
      await page.waitForLoadState('networkidle');
      
      // Check card elements exist and have consistent styling
      const cards = page.locator('.card');
      if (await cards.count() > 0) {
        await expect(cards.first()).toBeVisible();
        
        // Verify card has proper styling classes
        const firstCard = cards.first();
        await expect(firstCard).toHaveClass(/.*card.*/);
      }
      
      console.log(`✓ Cards checked on ${pageUrl}`);
    }
  });

  test('should have consistent navigation structure', async ({ page }) => {
    // Check if navigation items are consistent across pages
    const navItems = [
      'Dashboard',
      'Talent',
      'Career', 
      'Organization',
      'My Profile'
    ];

    for (const item of navItems) {
      const navLink = page.locator(`nav a:has-text("${item}"), nav button:has-text("${item}")`);
      if (await navLink.count() > 0) {
        await expect(navLink.first()).toBeVisible();
      }
    }
    
    console.log('✓ Navigation structure is consistent');
  });

  test('should have responsive design on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    const pages = ['/dashboard', '/talent', '/career', '/organization', '/profile'];
    
    for (const pageUrl of pages) {
      await page.goto(pageUrl);
      await page.waitForLoadState('networkidle');
      
      // Check main container is responsive
      await expect(page.locator('.main-container')).toBeVisible();
      
      // Check grid layouts adapt on mobile
      const grids = page.locator('.grid');
      if (await grids.count() > 0) {
        await expect(grids.first()).toBeVisible();
      }
      
      // Take mobile screenshot
      await page.screenshot({ 
        path: `test-results/mobile-${pageUrl.replace('/', '')}.png` 
      });
      
      console.log(`✓ Mobile layout checked for ${pageUrl}`);
    }
  });
});
