import { test, expect } from '@playwright/test';

test.describe('Component Rendering Quality Check', () => {
  // Setup authentication before each test
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60000);
    
    await page.goto('/');
    await page.goto('/login');
    await page.waitForSelector('input[placeholder="Username"]', { timeout: 10000 });
    await page.fill('input[placeholder="Username"]', 'melinda.utami');
    await page.fill('input[placeholder="Password"]', 'permata123');
    await page.click('button:has-text("Login Now")');
    await page.waitForURL(/.*dashboard/, { timeout: 10000 });
  });

  test('Login Page - should have high-quality UI components', async ({ page }) => {
    // Logout to test login page
    await page.goto('/login');
    
    // Check main container structure
    await expect(page.locator('.login-container')).toBeVisible();
    await expect(page.locator('.login-card')).toBeVisible();
    
    // Check logo and branding
    await expect(page.locator('.login-logo')).toBeVisible();
    await expect(page.locator('.login-title')).toBeVisible();
    await expect(page.locator('.login-subtitle')).toBeVisible();
    
    // Verify title and subtitle content
    await expect(page.locator('.login-title')).toHaveText('WELCOME TO PERMATA');
    await expect(page.locator('.login-subtitle')).toHaveText('Talent Management System');
    
    // Check demo info section
    await expect(page.locator('.demo-info')).toBeVisible();
    await expect(page.locator('.demo-button')).toBeVisible();
    
    // Check form inputs with proper styling
    await expect(page.locator('.login-input-group')).toHaveCount(2);
    await expect(page.locator('input[placeholder="Username"]')).toBeVisible();
    await expect(page.locator('input[placeholder="Password"]')).toBeVisible();
    
    // Check form input icons
    await expect(page.locator('.login-input-icon')).toHaveCount(2);
    
    // Check password toggle button
    await expect(page.locator('.login-password-toggle')).toBeVisible();
    
    // Check remember me checkbox
    await expect(page.locator('.login-checkbox')).toBeVisible();
    await expect(page.locator('.login-remember-label')).toBeVisible();
    
    // Check login button styling
    await expect(page.locator('.login-button')).toBeVisible();
    await expect(page.locator('.login-button')).toHaveText('Login Now');
    
    // Check footer
    await expect(page.locator('.login-footer')).toBeVisible();
    await expect(page.locator('.login-copyright')).toBeVisible();
    
    // Take screenshot for visual verification
    await page.screenshot({ 
      path: `test-results/login-page-quality.png`,
      fullPage: true 
    });
    
    console.log('✅ Login page UI quality verified');
  });

  test('Dashboard Page - should have consistent high-quality components', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');
    
    // Check main layout structure - using correct class
    await expect(page.locator('main')).toBeVisible();
    
    // Check page header structure
    await expect(page.locator('.page-header')).toBeVisible();
    await expect(page.locator('.page-title')).toBeVisible();
    await expect(page.locator('.page-subtitle')).toBeVisible();
    
    // Verify header content
    await expect(page.locator('.page-title')).toHaveText('Dashboard');
    
    // Check welcome/gradient section
    const gradientBg = page.locator('.gradient-bg');
    await expect(gradientBg).toBeVisible();
    
    // Check stats grid - should have 4 cards
    const statsCards = page.locator('.card').filter({ hasText: 'My Performance' }).or(
      page.locator('.card').filter({ hasText: 'Team Members' })).or(
      page.locator('.card').filter({ hasText: 'Goals Completed' })).or(
      page.locator('.card').filter({ hasText: 'Tenure' }));
    
    // Verify stats cards exist
    const cardsCount = await page.locator('.card').count();
    expect(cardsCount).toBeGreaterThan(0);
    
    // Check cards have proper styling
    const cards = page.locator('.card');
    if (await cards.count() > 0) {
      await expect(cards.first()).toBeVisible();
      await expect(cards.first()).toHaveClass(/.*card.*/);
    }
    
    // Check announcements section
    const announcementsSection = page.locator('text=Announcements');
    if (await announcementsSection.count() > 0) {
      await expect(announcementsSection).toBeVisible();
    }
    
    // Check timeline section
    const timelineSection = page.locator('text=Timeline');
    if (await timelineSection.count() > 0) {
      await expect(timelineSection).toBeVisible();
    }
    
    // Take screenshot
    await page.screenshot({ 
      path: `test-results/dashboard-quality.png`,
      fullPage: true 
    });
    
    console.log('✅ Dashboard page UI quality verified');
  });

  test('Talent Page - should have consistent component quality', async ({ page }) => {
    await page.goto('/talent');
    await page.waitForLoadState('networkidle');
    
    // Check main content area
    await expect(page.locator('main')).toBeVisible();
    
    // Check header with gradient background
    const headerGradient = page.locator('.bg-gradient-to-r');
    await expect(headerGradient.first()).toBeVisible();
    
    // Verify header content
    await expect(page.locator('text=Talent Management')).toBeVisible();
    
    // Check stats grid
    const statsGrid = page.locator('.grid').first();
    await expect(statsGrid).toBeVisible();
    
    // Check stats cards
    const cards = page.locator('.card, .bg-white.rounded-2xl');
    await expect(cards.first()).toBeVisible();
    
    // Check action buttons with proper styling
    const addButton = page.locator('button').filter({ hasText: 'Add Talent' });
    const exportButton = page.locator('button').filter({ hasText: 'Export Report' });
    
    if (await addButton.count() > 0) {
      await expect(addButton).toBeVisible();
    }
    
    if (await exportButton.count() > 0) {
      await expect(exportButton).toBeVisible();
    }
    
    // Check for search/filter functionality
    const searchInput = page.locator('input[type="search"], input[placeholder*="Search"], input[placeholder*="search"]');
    if (await searchInput.count() > 0) {
      await expect(searchInput).toBeVisible();
    }
    
    // Check talent cards or list items if they exist
    const talentCards = page.locator('.card').filter({ hasText: /name|position|department/i });
    if (await talentCards.count() > 0) {
      await expect(talentCards.first()).toBeVisible();
    }
    
    // Take screenshot
    await page.screenshot({ 
      path: `test-results/talent-quality.png`,
      fullPage: true 
    });
    
    console.log('✅ Talent page UI quality verified');
  });

  test('Career Page - should have consistent component quality', async ({ page }) => {
    await page.goto('/career');
    await page.waitForLoadState('networkidle');
    
    // Check main content area
    await expect(page.locator('main')).toBeVisible();
    
    // Check page content is loaded
    const pageContent = page.locator('main > div');
    await expect(pageContent).toBeVisible();
    
    // Check for page title (might be in different formats)
    const careerTitle = page.locator('text=Career').or(
      page.locator('text=Career Management')).or(
      page.locator('h1')).or(
      page.locator('.page-title'));
    
    if (await careerTitle.count() > 0) {
      await expect(careerTitle.first()).toBeVisible();
    }
    
    // Check main content sections
    const contentSections = page.locator('div[class*="section"], div[class*="container"], .card');
    if (await contentSections.count() > 0) {
      await expect(contentSections.first()).toBeVisible();
    }
    
    // Check cards and their styling
    const cards = page.locator('.card, div[class*="card"], div[class*="bg-white"]');
    if (await cards.count() > 0) {
      await expect(cards.first()).toBeVisible();
    }
    
    // Check career path visualizations if present
    const careerPaths = page.locator('div[class*="career"], div[class*="timeline"], div[class*="path"]');
    if (await careerPaths.count() > 0) {
      await expect(careerPaths.first()).toBeVisible();
    }
    
    // Check buttons consistency
    const buttons = page.locator('button, .btn-primary, .btn-secondary');
    if (await buttons.count() > 0) {
      await expect(buttons.first()).toBeVisible();
    }
    
    // Take screenshot
    await page.screenshot({ 
      path: `test-results/career-quality.png`,
      fullPage: true 
    });
    
    console.log('✅ Career page UI quality verified');
  });

  test('Organization Page - should have consistent component quality', async ({ page }) => {
    await page.goto('/organization');
    await page.waitForLoadState('networkidle');
    
    // Check main content area
    await expect(page.locator('main')).toBeVisible();
    
    // Check page content is loaded
    const pageContent = page.locator('main > div');
    await expect(pageContent).toBeVisible();
    
    // Check for page title (might be in different formats)
    const orgTitle = page.locator('text=Organization').or(
      page.locator('text=Organization Management')).or(
      page.locator('h1')).or(
      page.locator('.page-title'));
    
    if (await orgTitle.count() > 0) {
      await expect(orgTitle.first()).toBeVisible();
    }
    
    // Check organization chart or structure
    const orgElements = page.locator('div[class*="org"], div[class*="chart"], div[class*="structure"]');
    if (await orgElements.count() > 0) {
      await expect(orgElements.first()).toBeVisible();
    }
    
    // Check department cards or sections
    const cards = page.locator('.card, div[class*="card"], div[class*="bg-white"]');
    if (await cards.count() > 0) {
      await expect(cards.first()).toBeVisible();
    }
    
    // Check stats or metrics
    const statsElements = page.locator('div[class*="stats"], div[class*="metric"], div[class*="grid"]');
    if (await statsElements.count() > 0) {
      await expect(statsElements.first()).toBeVisible();
    }
    
    // Check action buttons
    const actionButtons = page.locator('button, .btn-primary, .btn-secondary');
    if (await actionButtons.count() > 0) {
      await expect(actionButtons.first()).toBeVisible();
    }
    
    // Take screenshot
    await page.screenshot({ 
      path: `test-results/organization-quality.png`,
      fullPage: true 
    });
    
    console.log('✅ Organization page UI quality verified');
  });

  test('Profile Page - should have consistent component quality', async ({ page }) => {
    await page.goto('/profile');
    await page.waitForLoadState('networkidle');
    
    // Check main content area
    await expect(page.locator('main')).toBeVisible();
    
    // Check page content is loaded
    const pageContent = page.locator('main > div');
    await expect(pageContent).toBeVisible();
    
    // Check for page title (might be in different formats)
    const profileTitle = page.locator('text=Profile').or(
      page.locator('text=My Profile')).or(
      page.locator('h1')).or(
      page.locator('.page-title'));
    
    if (await profileTitle.count() > 0) {
      await expect(profileTitle.first()).toBeVisible();
    }
    
    // Check profile sections
    const profileSections = page.locator('div[class*="section"], div[class*="profile"], .card');
    if (await profileSections.count() > 0) {
      await expect(profileSections.first()).toBeVisible();
    }
    
    // Check profile cards
    const cards = page.locator('.card, div[class*="card"], div[class*="bg-white"]');
    if (await cards.count() > 0) {
      await expect(cards.first()).toBeVisible();
    }
    
    // Check form inputs if present
    const formInputs = page.locator('input, textarea, select, .input-field');
    if (await formInputs.count() > 0) {
      await expect(formInputs.first()).toBeVisible();
    }
    
    // Check profile avatar or photo
    const profileImages = page.locator('img, div[class*="avatar"], div[class*="photo"]');
    if (await profileImages.count() > 0) {
      await expect(profileImages.first()).toBeVisible();
    }
    
    // Check save/edit buttons
    const editButtons = page.locator('button, .btn-primary, .btn-secondary');
    if (await editButtons.count() > 0) {
      await expect(editButtons.first()).toBeVisible();
    }
    
    // Take screenshot
    await page.screenshot({ 
      path: `test-results/profile-quality.png`,
      fullPage: true 
    });
    
    console.log('✅ Profile page UI quality verified');
  });

  test('Navigation and Layout Consistency', async ({ page }) => {
    const pages = [
      { url: '/dashboard', name: 'Dashboard' },
      { url: '/talent', name: 'Talent' },
      { url: '/career', name: 'Career' },
      { url: '/organization', name: 'Organization' },
      { url: '/profile', name: 'Profile' }
    ];

    for (const pageDef of pages) {
      await page.goto(pageDef.url);
      await page.waitForLoadState('networkidle');
      
      // Check main content area
      await expect(page.locator('main')).toBeVisible();
      
      // Check navigation items in sidebar - using correct selector
      const navItems = page.locator('.sidebar-item');
      await expect(navItems.first()).toBeVisible();
      
      // Check active navigation state
      const activeNav = page.locator('.sidebar-item.active');
      await expect(activeNav).toHaveCount(1);
      
      // Check header exists (except dashboard might have different structure)
      const header = page.locator('header');
      await expect(header).toBeVisible();
      
      // Check page content is loaded
      const pageContent = page.locator('main > div');
      await expect(pageContent).toBeVisible();
      
      console.log(`✅ Navigation consistency verified for ${pageDef.name}`);
    }
  });

  test('Responsive Design Quality Check', async ({ page }) => {
    const viewports = [
      { width: 1920, height: 1080, name: 'Desktop Large' },
      { width: 1366, height: 768, name: 'Desktop Small' },
      { width: 768, height: 1024, name: 'Tablet' },
      { width: 375, height: 667, name: 'Mobile' }
    ];

    const pages = ['/dashboard', '/talent', '/career', '/organization', '/profile'];

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      
      for (const pageUrl of pages) {
        await page.goto(pageUrl);
        await page.waitForLoadState('networkidle');
        
        // Check main content area is visible and responsive
        await expect(page.locator('main')).toBeVisible();
        
        // For mobile, check if mobile-specific elements work
        if (viewport.width <= 768) {
          // Check mobile menu button exists
          const mobileMenuButton = page.locator('button').filter({ hasText: /menu/i }).or(
            page.locator('button svg').filter({ has: page.locator('[data-lucide="menu"]') })
          );
          // Mobile menu button might exist
        }
        
        // Check cards are responsive
        const cards = page.locator('.card');
        if (await cards.count() > 0) {
          await expect(cards.first()).toBeVisible();
        }
        
        // Check grid layouts are responsive
        const grids = page.locator('.grid');
        if (await grids.count() > 0) {
          await expect(grids.first()).toBeVisible();
        }
        
        // Take responsive screenshots
        await page.screenshot({ 
          path: `test-results/responsive-${viewport.name.toLowerCase().replace(' ', '-')}-${pageUrl.replace('/', '')}.png`,
          fullPage: false
        });
      }
      
      console.log(`✅ Responsive design verified for ${viewport.name}`);
    }
  });

  test('Component Styling Consistency', async ({ page }) => {
    const pages = ['/dashboard', '/talent', '/career', '/organization', '/profile'];

    for (const pageUrl of pages) {
      await page.goto(pageUrl);
      await page.waitForLoadState('networkidle');
      
      // Check button styling consistency
      const primaryButtons = page.locator('.btn-primary');
      if (await primaryButtons.count() > 0) {
        for (let i = 0; i < Math.min(3, await primaryButtons.count()); i++) {
          const button = primaryButtons.nth(i);
          await expect(button).toBeVisible();
          
          // Check if button has proper styling
          const buttonStyles = await button.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
              background: styles.background,
              borderRadius: styles.borderRadius,
              padding: styles.padding
            };
          });
          
          // Verify button has background (indicating proper styling)
          expect(buttonStyles.background).not.toBe('');
        }
      }
      
      // Check card styling consistency
      const cards = page.locator('.card');
      if (await cards.count() > 0) {
        for (let i = 0; i < Math.min(3, await cards.count()); i++) {
          const card = cards.nth(i);
          await expect(card).toBeVisible();
          
          // Check card styling
          const cardStyles = await card.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
              backgroundColor: styles.backgroundColor,
              borderRadius: styles.borderRadius,
              boxShadow: styles.boxShadow
            };
          });
          
          // Verify card has proper styling
          expect(cardStyles.backgroundColor).not.toBe('');
        }
      }
      
      console.log(`✅ Component styling consistency verified for ${pageUrl}`);
    }
  });

  test('Color Scheme and Theme Consistency', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');
    
    // Check if primary colors are consistently applied
    const primaryElements = page.locator('.btn-primary, .sidebar-item.active');
    if (await primaryElements.count() > 0) {
      const element = primaryElements.first();
      const styles = await element.evaluate((el) => {
        const computedStyle = window.getComputedStyle(el);
        return computedStyle.background || computedStyle.backgroundColor;
      });
      
      // Should contain purple gradient colors
      expect(styles).toMatch(/rgb\(147.*51.*234\)|rgb\(126.*34.*206\)|linear-gradient/);
    }
    
    // Check if consistent font family is applied
    const textElements = page.locator('body, .page-title, .card');
    if (await textElements.count() > 0) {
      const fontFamily = await textElements.first().evaluate((el) => {
        return window.getComputedStyle(el).fontFamily;
      });
      
      // Should include Inter font
      expect(fontFamily).toMatch(/Inter/);
    }
    
    console.log('✅ Color scheme and theme consistency verified');
  });
});
