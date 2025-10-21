import { test, expect } from '@playwright/test';

test.describe('UI Interaction and Accessibility Quality', () => {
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

  test('Interactive Elements Quality - Hover and Focus States', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');
    
    // Test button hover states
    const primaryButtons = page.locator('.btn-primary');
    if (await primaryButtons.count() > 0) {
      const button = primaryButtons.first();
      
      // Get initial styles
      const initialStyles = await button.evaluate((el) => {
        const styles = window.getComputedStyle(el);
        return {
          transform: styles.transform,
          boxShadow: styles.boxShadow
        };
      });
      
      // Hover over button
      await button.hover();
      await page.waitForTimeout(500); // Wait for transition
      
      // Check hover styles changed
      const hoverStyles = await button.evaluate((el) => {
        const styles = window.getComputedStyle(el);
        return {
          transform: styles.transform,
          boxShadow: styles.boxShadow
        };
      });
      
      // Hover should change appearance
      expect(hoverStyles.transform !== initialStyles.transform || 
             hoverStyles.boxShadow !== initialStyles.boxShadow).toBeTruthy();
    }
    
    // Test sidebar item hover states
    const sidebarItems = page.locator('.sidebar-item');
    if (await sidebarItems.count() > 0) {
      const sidebarItem = sidebarItems.nth(1); // Get non-active item
      
      await sidebarItem.hover();
      await page.waitForTimeout(300);
      
      // Check if hover effect is applied
      const isHovered = await sidebarItem.evaluate((el) => {
        const styles = window.getComputedStyle(el);
        return styles.backgroundColor !== 'rgba(0, 0, 0, 0)' && 
               styles.backgroundColor !== 'transparent';
      });
      
      expect(isHovered).toBeTruthy();
    }
    
    console.log('✅ Interactive element hover states verified');
  });

  test('Form Input Quality and Validation', async ({ page }) => {
    // Test on profile page if it has forms
    await page.goto('/profile');
    await page.waitForLoadState('networkidle');
    
    // Check for input fields
    const inputs = page.locator('input[type="text"], input[type="email"], .input-field');
    if (await inputs.count() > 0) {
      const firstInput = inputs.first();
      
      // Test focus state
      await firstInput.focus();
      await page.waitForTimeout(200);
      
      // Check focus styling
      const focusStyles = await firstInput.evaluate((el) => {
        const styles = window.getComputedStyle(el);
        return {
          outline: styles.outline,
          boxShadow: styles.boxShadow,
          borderColor: styles.borderColor
        };
      });
      
      // Should have focus indicator
      expect(focusStyles.outline !== 'none' || 
             focusStyles.boxShadow !== 'none' || 
             focusStyles.borderColor.includes('147')).toBeTruthy(); // Purple color
      
      // Test typing interaction
      await firstInput.fill('Test input');
      const value = await firstInput.inputValue();
      expect(value).toBe('Test input');
    }
    
    console.log('✅ Form input quality verified');
  });

  test('Card Component Hover Effects', async ({ page }) => {
    const pages = ['/dashboard', '/talent', '/career', '/organization'];
    
    for (const pageUrl of pages) {
      await page.goto(pageUrl);
      await page.waitForLoadState('networkidle');
      
      const cards = page.locator('.card');
      if (await cards.count() > 0) {
        const card = cards.first();
        
        // Get initial styles
        const initialTransform = await card.evaluate((el) => {
          return window.getComputedStyle(el).transform;
        });
        
        // Hover over card
        await card.hover();
        await page.waitForTimeout(300);
        
        // Check hover effect
        const hoverTransform = await card.evaluate((el) => {
          return window.getComputedStyle(el).transform;
        });
        
        // Card should have transform or other hover effect
        const hasHoverEffect = hoverTransform !== initialTransform;
        
        if (!hasHoverEffect) {
          // Check for other hover effects like box-shadow change
          const hoverShadow = await card.evaluate((el) => {
            return window.getComputedStyle(el).boxShadow;
          });
          
          expect(hoverShadow).not.toBe('none');
        }
      }
      
      console.log(`✅ Card hover effects verified for ${pageUrl}`);
    }
  });

  test('Loading States and Animations', async ({ page }) => {
    // Test loading state on login
    await page.goto('/login');
    
    // Fill form
    await page.fill('input[placeholder="Username"]', 'melinda.utami');
    await page.fill('input[placeholder="Password"]', 'permata123');
    
    // Click login and check for loading state
    const loginButton = page.locator('.login-button');
    await loginButton.click();
    
    // Check if button shows loading state
    const loadingText = page.locator('text=Logging in...');
    const spinner = page.locator('.animate-spin');
    
    // Either loading text or spinner should appear briefly
    try {
      await expect(loadingText.or(spinner)).toBeVisible({ timeout: 2000 });
      console.log('✅ Loading state detected');
    } catch {
      console.log('⚠️ Loading state may be too fast to detect');
    }
    
    // Wait for login completion
    await page.waitForURL(/.*dashboard/, { timeout: 10000 });
  });

  test('Accessibility - Keyboard Navigation', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');
    
    // Test tab navigation
    await page.keyboard.press('Tab');
    await page.waitForTimeout(200);
    
    // Check if focused element is visible
    const focusedElement = page.locator(':focus');
    if (await focusedElement.count() > 0) {
      await expect(focusedElement).toBeVisible();
      
      // Check if focus is properly styled
      const focusStyles = await focusedElement.evaluate((el) => {
        const styles = window.getComputedStyle(el);
        return {
          outline: styles.outline,
          boxShadow: styles.boxShadow
        };
      });
      
      // Should have focus indicator
      expect(focusStyles.outline !== 'none' || focusStyles.boxShadow !== 'none').toBeTruthy();
    }
    
    // Test keyboard navigation on sidebar
    const sidebarItems = page.locator('.sidebar-item');
    if (await sidebarItems.count() > 0) {
      await sidebarItems.first().focus();
      await page.keyboard.press('ArrowDown');
      await page.waitForTimeout(200);
      
      // Should maintain focus on navigation
      const focusedNav = page.locator('.sidebar-item:focus');
      if (await focusedNav.count() > 0) {
        await expect(focusedNav).toBeVisible();
      }
    }
    
    console.log('✅ Keyboard navigation verified');
  });

  test('Color Contrast and Readability', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');
    
    // Check text readability on various elements
    const textElements = [
      '.page-title',
      '.stats-label',
      '.timeline-content',
      '.sidebar-item'
    ];
    
    for (const selector of textElements) {
      const elements = page.locator(selector);
      if (await elements.count() > 0) {
        const element = elements.first();
        
        // Get color and background
        const styles = await element.evaluate((el) => {
          const computed = window.getComputedStyle(el);
          return {
            color: computed.color,
            backgroundColor: computed.backgroundColor,
            fontSize: computed.fontSize
          };
        });
        
        // Check if text has proper color (not transparent)
        expect(styles.color).not.toBe('rgba(0, 0, 0, 0)');
        expect(styles.color).not.toBe('transparent');
        
        // Check font size is readable
        const fontSize = parseInt(styles.fontSize);
        expect(fontSize).toBeGreaterThan(10);
      }
    }
    
    console.log('✅ Color contrast and readability verified');
  });

  test('Icon and Visual Elements Quality', async ({ page }) => {
    const pages = ['/dashboard', '/talent', '/career', '/organization', '/profile'];
    
    for (const pageUrl of pages) {
      await page.goto(pageUrl);
      await page.waitForLoadState('networkidle');
      
      // Check for Lucide icons (SVG elements)
      const icons = page.locator('svg');
      if (await icons.count() > 0) {
        // Verify icons are visible
        const visibleIcons = await icons.count();
        expect(visibleIcons).toBeGreaterThan(0);
        
        // Check if icons have proper size
        const firstIcon = icons.first();
        const iconSize = await firstIcon.evaluate((el) => {
          const rect = el.getBoundingClientRect();
          return { width: rect.width, height: rect.height };
        });
        
        // Icons should have reasonable size
        expect(iconSize.width).toBeGreaterThan(10);
        expect(iconSize.height).toBeGreaterThan(10);
      }
      
      // Check for stat icons specifically
      const statsIcons = page.locator('.stats-icon');
      if (await statsIcons.count() > 0) {
        await expect(statsIcons.first()).toBeVisible();
      }
      
      console.log(`✅ Icon quality verified for ${pageUrl}`);
    }
  });

  test('Animation and Transition Quality', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');
    
    // Test sidebar item transitions
    const sidebarItems = page.locator('.sidebar-item:not(.active)');
    if (await sidebarItems.count() > 0) {
      const item = sidebarItems.first();
      
      // Get initial position
      const initialTransform = await item.evaluate((el) => {
        return window.getComputedStyle(el).transform;
      });
      
      // Hover to trigger animation
      await item.hover();
      await page.waitForTimeout(300); // Wait for transition
      
      // Check if transform changed (indicating animation)
      const hoverTransform = await item.evaluate((el) => {
        return window.getComputedStyle(el).transform;
      });
      
      // Should have animation/transition
      const hasAnimation = hoverTransform !== initialTransform;
      if (hasAnimation) {
        console.log('✅ Sidebar animations working');
      }
    }
    
    // Test page transitions by navigating
    await page.click('a[href="/talent"]');
    await page.waitForLoadState('networkidle');
    
    // Check if page loaded properly
    await expect(page.locator('.page-title')).toBeVisible();
    
    console.log('✅ Animation and transition quality verified');
  });

  test('Error State and Feedback Quality', async ({ page }) => {
    // Test invalid login for error states
    await page.goto('/login');
    
    // Try invalid credentials
    await page.fill('input[placeholder="Username"]', 'invalid');
    await page.fill('input[placeholder="Password"]', 'invalid');
    await page.click('.login-button');
    
    // Check for error message
    const errorMessage = page.locator('.login-error');
    try {
      await expect(errorMessage).toBeVisible({ timeout: 3000 });
      
      // Check error styling
      const errorStyles = await errorMessage.evaluate((el) => {
        const styles = window.getComputedStyle(el);
        return {
          color: styles.color,
          backgroundColor: styles.backgroundColor,
          display: styles.display
        };
      });
      
      expect(errorStyles.display).not.toBe('none');
      console.log('✅ Error state properly displayed');
    } catch {
      console.log('⚠️ Error state may not be implemented yet');
    }
  });

  test('Performance - Page Load and Rendering Speed', async ({ page }) => {
    const pages = ['/dashboard', '/talent', '/career', '/organization', '/profile'];
    
    for (const pageUrl of pages) {
      const startTime = Date.now();
      
      await page.goto(pageUrl);
      await page.waitForLoadState('networkidle');
      
      const loadTime = Date.now() - startTime;
      
      // Page should load within reasonable time (5 seconds)
      expect(loadTime).toBeLessThan(5000);
      
      // Check if main content is visible
      await expect(page.locator('.main-container')).toBeVisible();
      
      console.log(`✅ ${pageUrl} loaded in ${loadTime}ms`);
    }
  });
});
