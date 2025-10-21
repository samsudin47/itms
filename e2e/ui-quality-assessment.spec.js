import { test, expect } from '@playwright/test';

test.describe('UI Quality and Component Rendering Assessment', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60000);
    
    await page.goto('/');
    await page.goto('/login');
    await page.waitForSelector('input[placeholder="Enter your username"]', { timeout: 10000 });
    await page.fill('input[placeholder="Enter your username"]', 'melinda.utami');
    await page.fill('input[placeholder="Enter your password"]', 'permata123');
    await page.click('button:has-text("Sign In")');
    await page.waitForURL(/.*dashboard/, { timeout: 10000 });
  });

  test('Login Page - Reference Standard UI Quality', async ({ page }) => {
    await page.goto('/login');
    
    // ✅ Check login page as the "gold standard" for UI quality - Updated for TailwindCSS
    const qualityChecks = {
      hasContainer: await page.locator('div.min-h-screen').count() > 0,
      hasCard: await page.locator('div.bg-white\\/80').count() > 0,
      hasLogo: await page.locator('svg').count() >= 1, // Shield icon
      hasTitle: await page.locator('h1:has-text("Welcome to PERMATA")').count() > 0,
      hasSubtitle: await page.locator('p:has-text("Professional Talent Management")').count() > 0,
      hasStyledInputs: await page.locator('input[type="text"], input[type="password"]').count() >= 2,
      hasStyledButton: await page.locator('button:has-text("Sign In")').count() > 0,
      hasIcons: await page.locator('svg').count() >= 4, // User, Lock, Eye icons + Shield
      hasDemoSection: await page.locator('div:has-text("Quick Demo Access")').count() > 0,
      hasFooter: await page.locator('div:has-text("© 2025 PERMATA")').count() > 0
    };
    
    const passedChecks = Object.values(qualityChecks).filter(Boolean).length;
    const totalChecks = Object.keys(qualityChecks).length;
    
    console.log(`✅ Login Page Quality Score: ${passedChecks}/${totalChecks} (${Math.round(passedChecks/totalChecks*100)}%)`);
    console.log(`✅ Login Page components: ${JSON.stringify(qualityChecks, null, 2)}`);
    
    // Login page should have high quality standards
    expect(passedChecks).toBeGreaterThanOrEqual(8); // At least 80% of quality checks should pass
    
    await page.screenshot({ path: 'test-results/login-quality-reference.png', fullPage: true });
  });

  test('Dashboard Page - UI Quality Assessment', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');
    
    const qualityChecks = {
      hasPageStructure: await page.locator('div').count() > 10,
      hasNavigation: await page.locator('[class*="sidebar"], nav').count() > 0,
      hasHeader: await page.locator('header, [class*="header"]').count() > 0,
      hasCards: await page.locator('[class*="card"], [class*="bg-white"]').count() > 0,
      hasButtons: await page.locator('button').count() > 0,
      hasIcons: await page.locator('svg').count() > 0,
      hasStyledElements: await page.locator('[class*="rounded"], [class*="shadow"]').count() > 0,
      hasGradients: await page.locator('[class*="gradient"]').count() > 0,
      hasSpacing: await page.locator('[class*="p-"], [class*="m-"], [class*="space-"]').count() > 0,
      hasGrid: await page.locator('[class*="grid"], [class*="flex"]').count() > 0
    };
    
    const passedChecks = Object.values(qualityChecks).filter(Boolean).length;
    const totalChecks = Object.keys(qualityChecks).length;
    
    console.log(`✅ Dashboard Quality Score: ${passedChecks}/${totalChecks} (${Math.round(passedChecks/totalChecks*100)}%)`);
    
    // Dashboard should match login page quality standards
    expect(passedChecks).toBeGreaterThanOrEqual(7); // At least 70% for internal pages
    
    await page.screenshot({ path: 'test-results/dashboard-quality-assessment.png', fullPage: true });
  });

  test('Talent Page - UI Quality Assessment', async ({ page }) => {
    await page.goto('/talent');
    await page.waitForLoadState('networkidle');
    
    const qualityChecks = {
      hasPageStructure: await page.locator('div').count() > 10,
      hasTitle: await page.locator('h1, h2, [class*="title"]').count() > 0,
      hasCards: await page.locator('[class*="card"], [class*="bg-white"]').count() > 0,
      hasButtons: await page.locator('button').count() > 0,
      hasActionButtons: await page.locator('button').filter({ hasText: /Add|Export|Create|View/ }).count() > 0,
      hasSearch: await page.locator('input[type="search"], input[placeholder*="search"], input[placeholder*="Search"]').count() > 0,
      hasFilters: await page.locator('select, [class*="filter"]').count() > 0,
      hasIcons: await page.locator('svg').count() > 0,
      hasStyledElements: await page.locator('[class*="rounded"], [class*="shadow"]').count() > 0,
      hasDataDisplay: await page.locator('[class*="grid"], [class*="list"], [class*="table"]').count() > 0
    };
    
    const passedChecks = Object.values(qualityChecks).filter(Boolean).length;
    const totalChecks = Object.keys(qualityChecks).length;
    
    console.log(`✅ Talent Page Quality Score: ${passedChecks}/${totalChecks} (${Math.round(passedChecks/totalChecks*100)}%)`);
    
    expect(passedChecks).toBeGreaterThanOrEqual(6); // Management pages should have good functionality
    
    await page.screenshot({ path: 'test-results/talent-quality-assessment.png', fullPage: true });
  });

  test('Career Page - UI Quality Assessment', async ({ page }) => {
    await page.goto('/career');
    await page.waitForLoadState('networkidle');
    
    const qualityChecks = {
      hasPageStructure: await page.locator('div').count() > 10,
      hasTitle: await page.locator('h1, h2, [class*="title"]').count() > 0,
      hasCards: await page.locator('[class*="card"], [class*="bg-white"]').count() > 0,
      hasButtons: await page.locator('button').count() > 0,
      hasIcons: await page.locator('svg').count() > 0,
      hasStyledElements: await page.locator('[class*="rounded"], [class*="shadow"]').count() > 0,
      hasCareerElements: await page.locator('[class*="career"], [class*="path"], [class*="timeline"]').count() > 0,
      hasProgressIndicators: await page.locator('[class*="progress"], [class*="step"]').count() > 0,
      hasInteractiveElements: await page.locator('a, button, [class*="clickable"]').count() > 0,
      hasVisualHierarchy: await page.locator('h1, h2, h3, h4').count() > 0
    };
    
    const passedChecks = Object.values(qualityChecks).filter(Boolean).length;
    const totalChecks = Object.keys(qualityChecks).length;
    
    console.log(`✅ Career Page Quality Score: ${passedChecks}/${totalChecks} (${Math.round(passedChecks/totalChecks*100)}%)`);
    
    expect(passedChecks).toBeGreaterThanOrEqual(6);
    
    await page.screenshot({ path: 'test-results/career-quality-assessment.png', fullPage: true });
  });

  test('Organization Page - UI Quality Assessment', async ({ page }) => {
    await page.goto('/organization');
    await page.waitForLoadState('networkidle');
    
    const qualityChecks = {
      hasPageStructure: await page.locator('div').count() > 10,
      hasTitle: await page.locator('h1, h2, [class*="title"]').count() > 0,
      hasCards: await page.locator('[class*="card"], [class*="bg-white"]').count() > 0,
      hasButtons: await page.locator('button').count() > 0,
      hasIcons: await page.locator('svg').count() > 0,
      hasStyledElements: await page.locator('[class*="rounded"], [class*="shadow"]').count() > 0,
      hasOrgElements: await page.locator('[class*="org"], [class*="department"], [class*="team"]').count() > 0,
      hasChartElements: await page.locator('[class*="chart"], [class*="tree"], [class*="hierarchy"]').count() > 0,
      hasStatsElements: await page.locator('[class*="stats"], [class*="metric"], [class*="count"]').count() > 0,
      hasLayoutStructure: await page.locator('[class*="grid"], [class*="flex"], [class*="container"]').count() > 0
    };
    
    const passedChecks = Object.values(qualityChecks).filter(Boolean).length;
    const totalChecks = Object.keys(qualityChecks).length;
    
    console.log(`✅ Organization Page Quality Score: ${passedChecks}/${totalChecks} (${Math.round(passedChecks/totalChecks*100)}%)`);
    
    expect(passedChecks).toBeGreaterThanOrEqual(6);
    
    await page.screenshot({ path: 'test-results/organization-quality-assessment.png', fullPage: true });
  });

  test('Profile Page - UI Quality Assessment', async ({ page }) => {
    await page.goto('/profile');
    await page.waitForLoadState('networkidle');
    
    const qualityChecks = {
      hasPageStructure: await page.locator('div').count() > 10,
      hasTitle: await page.locator('h1, h2, [class*="title"]').count() > 0,
      hasCards: await page.locator('[class*="card"], [class*="bg-white"]').count() > 0,
      hasButtons: await page.locator('button').count() > 0,
      hasFormElements: await page.locator('input, textarea, select').count() > 0,
      hasProfileElements: await page.locator('[class*="profile"], [class*="avatar"], img').count() > 0,
      hasEditableFields: await page.locator('input[type="text"], input[type="email"], textarea').count() > 0,
      hasIcons: await page.locator('svg').count() > 0,
      hasStyledElements: await page.locator('[class*="rounded"], [class*="shadow"]').count() > 0,
      hasSaveActions: await page.locator('button').filter({ hasText: /Save|Update|Edit|Submit/ }).count() > 0
    };
    
    const passedChecks = Object.values(qualityChecks).filter(Boolean).length;
    const totalChecks = Object.keys(qualityChecks).length;
    
    console.log(`✅ Profile Page Quality Score: ${passedChecks}/${totalChecks} (${Math.round(passedChecks/totalChecks*100)}%)`);
    
    expect(passedChecks).toBeGreaterThanOrEqual(6);
    
    await page.screenshot({ path: 'test-results/profile-quality-assessment.png', fullPage: true });
  });

  test('Cross-Page UI Consistency Check', async ({ page }) => {
    const pages = [
      { url: '/dashboard', name: 'Dashboard' },
      { url: '/talent', name: 'Talent' },
      { url: '/career', name: 'Career' },
      { url: '/organization', name: 'Organization' },
      { url: '/profile', name: 'Profile' }
    ];
    
    const consistencyResults = {};
    
    for (const pageDef of pages) {
      await page.goto(pageDef.url);
      await page.waitForLoadState('networkidle');
      
      const checks = {
        hasNavigation: await page.locator('[class*="sidebar"], nav, [class*="navigation"]').count() > 0,
        hasHeader: await page.locator('header, [class*="header"]').count() > 0,
        hasButtons: await page.locator('button').count() > 0,
        hasIcons: await page.locator('svg').count() > 0,
        hasCards: await page.locator('[class*="card"], [class*="bg-white"]').count() > 0,
        hasStyledElements: await page.locator('[class*="rounded"], [class*="shadow"], [class*="border"]').count() > 0,
        hasResponsiveElements: await page.locator('[class*="sm:"], [class*="md:"], [class*="lg:"]').count() > 0,
        hasColorScheme: await page.locator('[class*="purple"], [class*="blue"], [class*="gray"]').count() > 0
      };
      
      const score = Object.values(checks).filter(Boolean).length;
      consistencyResults[pageDef.name] = { score, total: Object.keys(checks).length, checks };
      
      console.log(`✅ ${pageDef.name} Consistency Score: ${score}/${Object.keys(checks).length}`);
    }
    
    // Check consistency across pages
    const scores = Object.values(consistencyResults).map(r => r.score);
    const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
    const minScore = Math.min(...scores);
    const maxScore = Math.max(...scores);
    
    console.log(`✅ Overall UI Consistency: Avg ${avgScore.toFixed(1)}, Range ${minScore}-${maxScore}`);
    
    // Pages should have consistent quality (scores shouldn't vary too much)
    const scoreVariance = maxScore - minScore;
    expect(scoreVariance).toBeLessThanOrEqual(3); // No page should be too different from others
    expect(minScore).toBeGreaterThanOrEqual(4); // All pages should meet minimum standards
  });

  test('Interactive Elements Quality Check', async ({ page }) => {
    const pages = ['/dashboard', '/talent', '/career', '/organization', '/profile'];
    
    for (const pageUrl of pages) {
      await page.goto(pageUrl);
      await page.waitForLoadState('networkidle');
      
      // Check button interactions
      const buttons = page.locator('button:visible');
      const buttonCount = await buttons.count();
      
      if (buttonCount > 0) {
        const firstButton = buttons.first();
        
        // Test hover state
        await firstButton.hover();
        await page.waitForTimeout(200);
        
        // Button should still be visible and clickable
        await expect(firstButton).toBeVisible();
        
        console.log(`✅ ${pageUrl}: ${buttonCount} interactive buttons tested`);
      }
      
      // Check link interactions
      const links = page.locator('a:visible');
      const linkCount = await links.count();
      if (linkCount > 0) {
        console.log(`✅ ${pageUrl}: ${linkCount} links available`);
      }
      
      // Check form inputs
      const inputs = page.locator('input:visible, textarea:visible, select:visible');
      const inputCount = await inputs.count();
      if (inputCount > 0) {
        console.log(`✅ ${pageUrl}: ${inputCount} form inputs available`);
      }
    }
  });

  test('Visual Design Quality Assessment', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');
    
    const designQuality = {
      hasConsistentSpacing: await page.locator('[class*="p-"], [class*="m-"], [class*="space-"]').count() > 5,
      hasRoundedCorners: await page.locator('[class*="rounded"]').count() > 3,
      hasShadows: await page.locator('[class*="shadow"]').count() > 2,
      hasGradients: await page.locator('[class*="gradient"]').count() > 0,
      hasHoverEffects: await page.locator('[class*="hover:"]').count() > 3,
      hasTransitions: await page.locator('[class*="transition"]').count() > 3,
      hasProperTypography: await page.locator('h1, h2, h3, h4, h5, h6').count() > 2,
      hasColorHierarchy: await page.locator('[class*="text-gray"], [class*="text-blue"], [class*="text-purple"]').count() > 5,
      hasIconography: await page.locator('svg').count() > 5,
      hasLayoutStructure: await page.locator('[class*="grid"], [class*="flex"], [class*="container"]').count() > 5
    };
    
    const qualityScore = Object.values(designQuality).filter(Boolean).length;
    const totalChecks = Object.keys(designQuality).length;
    
    console.log(`✅ Visual Design Quality: ${qualityScore}/${totalChecks} (${Math.round(qualityScore/totalChecks*100)}%)`);
    console.log(`✅ Design Elements: ${JSON.stringify(designQuality, null, 2)}`);
    
    // Should meet high design standards like login page
    expect(qualityScore).toBeGreaterThanOrEqual(6); // At least 60% of design elements should be present
  });

  test('Mobile Responsiveness Quality Check', async ({ page }) => {
    const viewports = [
      { width: 375, height: 667, name: 'Mobile' },
      { width: 768, height: 1024, name: 'Tablet' },
      { width: 1024, height: 768, name: 'Desktop' }
    ];
    
    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/dashboard');
      await page.waitForLoadState('networkidle');
      
      const responsiveQuality = {
        hasResponsiveClasses: await page.locator('[class*="sm:"], [class*="md:"], [class*="lg:"], [class*="xl:"]').count() > 0,
        hasFlexibleLayouts: await page.locator('[class*="flex"], [class*="grid"]').count() > 0,
        hasHiddenElements: await page.locator('[class*="hidden"], [class*="block"]').count() > 0,
        hasAdaptiveText: await page.locator('[class*="text-sm"], [class*="text-base"], [class*="text-lg"]').count() > 0,
        hasAdaptivePadding: await page.locator('[class*="p-"], [class*="px-"], [class*="py-"]').count() > 0,
        contentVisible: await page.locator('div').count() > 10,
        buttonsAccessible: await page.locator('button:visible').count() > 0,
        navigationWorking: await page.locator('[class*="sidebar"], nav').count() > 0
      };
      
      const score = Object.values(responsiveQuality).filter(Boolean).length;
      console.log(`✅ ${viewport.name} (${viewport.width}x${viewport.height}): ${score}/8 responsive quality`);
      
      expect(score).toBeGreaterThanOrEqual(5); // Should work well on all viewports
      
      await page.screenshot({ 
        path: `test-results/responsive-${viewport.name.toLowerCase()}-quality.png`,
        fullPage: false 
      });
    }
  });
});
