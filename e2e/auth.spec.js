import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    await page.goto('/');
    
    // Should redirect to login page
    await expect(page).toHaveURL(/.*login/);
    
    // Check if login page elements are visible
    await expect(page.locator('text=WELCOME TO PERMATA')).toBeVisible();
    await expect(page.locator('input[placeholder="Username"]')).toBeVisible();
    await expect(page.locator('input[placeholder="Password"]')).toBeVisible();
    
    // Fill login form
    await page.fill('input[placeholder="Username"]', 'melinda.utami');
    await page.fill('input[placeholder="Password"]', 'permata123');
    
    // Click login button
    await page.click('button:has-text("Login Now")');
    
    // Should redirect to dashboard
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Check if dashboard elements are visible
    await expect(page.locator('text=Welcome Back')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'MELINDA RIZKI UTAMI' })).toBeVisible();
  });

  test('should show error with invalid credentials', async ({ page }) => {
    await page.goto('/login');
    
    // Fill with invalid credentials
    await page.fill('input[placeholder="Username"]', 'invalid');
    await page.fill('input[placeholder="Password"]', 'invalid');
    
    // Click login button
    await page.click('button:has-text("Login Now")');
    
    // Should show error message
    await expect(page.locator('text=Username atau password salah')).toBeVisible();
  });

  test('should use demo login button', async ({ page }) => {
    await page.goto('/login');
    
    // Click use demo button
    await page.click('button:has-text("Use Demo")');
    
    // Check if form is filled
    await expect(page.locator('input[placeholder="Username"]')).toHaveValue('melinda.utami');
    await expect(page.locator('input[placeholder="Password"]')).toHaveValue('permata123');
  });
});
