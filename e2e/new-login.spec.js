import { test, expect } from '@playwright/test';

test.describe('New Login Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('should display branding and features on desktop', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Desktop-specific test');
    
    // Check branding section - use more specific selector
    await expect(page.getByText('IT Talent Management').first()).toBeVisible();
    await expect(page.getByText('Sistem Manajemen Talenta Terpadu')).toBeVisible();
    
    // Check features section
    await expect(page.getByText('Mengapa Memilih Platform Kami?')).toBeVisible();
    await expect(page.getByText('Dashboard yang komprehensif untuk monitoring talenta')).toBeVisible();
    
    // Check features grid
    await expect(page.getByText('Manajemen Talenta')).toBeVisible();
    await expect(page.getByText('Pengembangan Karir')).toBeVisible();
    await expect(page.getByText('Penilaian Kinerja')).toBeVisible();
    await expect(page.getByText('Goal Setting')).toBeVisible();
    await expect(page.getByText('Manajemen Organisasi')).toBeVisible();
    await expect(page.getByText('Analytics & Reports')).toBeVisible();
  });

  test('should display features on mobile', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Mobile-specific test');
    
    // Check mobile header
    await expect(page.getByText('IT Talent Management')).toBeVisible();
    await expect(page.getByText('Masuk ke akun Anda')).toBeVisible();
    
    // Check mobile features section
    await expect(page.getByText('Fitur Utama')).toBeVisible();
    await expect(page.getByText('Manajemen Talenta')).toBeVisible();
    await expect(page.getByText('Dan masih banyak fitur lainnya...')).toBeVisible();
  });

  test('should have functional login form', async ({ page }) => {
    // Check form elements
    await expect(page.getByLabel('Username')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
    await expect(page.getByRole('checkbox', { name: 'Ingat saya' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Lupa password?' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Masuk' })).toBeVisible();
    
    // Check security notice
    await expect(page.getByText('Koneksi Anda dilindungi dengan enkripsi end-to-end')).toBeVisible();
  });

  test('should show/hide password', async ({ page }) => {
    const passwordInput = page.getByLabel('Password');
    // More specific selector for password toggle button
    const toggleButton = page.locator('[name="password"]').locator('..').locator('button');
    
    // Password should be hidden by default
    await expect(passwordInput).toHaveAttribute('type', 'password');
    
    // Click toggle to show password
    await toggleButton.click();
    await expect(passwordInput).toHaveAttribute('type', 'text');
    
    // Click toggle to hide password again
    await toggleButton.click();
    await expect(passwordInput).toHaveAttribute('type', 'password');
  });

  test('should show error for invalid credentials', async ({ page }) => {
    // Fill invalid credentials
    await page.getByLabel('Username').fill('invalid.user');
    await page.getByLabel('Password').fill('wrongpassword');
    
    // Submit form
    await page.getByRole('button', { name: 'Masuk' }).click();
    
    // Check error message
    await expect(page.getByText('Username atau password salah')).toBeVisible();
    
    // Should stay on login page
    await expect(page).toHaveURL('/login');
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    // Fill valid credentials
    await page.getByLabel('Username').fill('melinda.utami');
    await page.getByLabel('Password').fill('permata123');
    
    // Submit form
    await page.getByRole('button', { name: 'Masuk' }).click();
    
    // Should redirect to dashboard
    await expect(page).toHaveURL('/dashboard');
  });

  test('should clear error when user types', async ({ page }) => {
    // First, trigger an error
    await page.getByLabel('Username').fill('invalid.user');
    await page.getByLabel('Password').fill('wrongpassword');
    await page.getByRole('button', { name: 'Masuk' }).click();
    
    // Check error is visible
    await expect(page.getByText('Username atau password salah')).toBeVisible();
    
    // Type in username field
    await page.getByLabel('Username').fill('new.user');
    
    // Error should disappear
    await expect(page.getByText('Username atau password salah')).not.toBeVisible();
  });

  test('should have proper form validation', async ({ page }) => {
    // Try to submit empty form
    await page.getByRole('button', { name: 'Masuk' }).click();
    
    // Check HTML5 validation (required fields)
    const usernameInput = page.getByLabel('Username');
    const passwordInput = page.getByLabel('Password');
    
    await expect(usernameInput).toHaveAttribute('required');
    await expect(passwordInput).toHaveAttribute('required');
  });

  test('should have proper footer information', async ({ page }) => {
    await expect(page.getByText('© 2025 IT Talent Management System')).toBeVisible();
    await expect(page.getByText('Platform terpercaya untuk mengelola talenta IT')).toBeVisible();
  });

  test('should be responsive', async ({ page, isMobile }) => {
    if (isMobile) {
      // On mobile, mobile header should be visible
      await expect(page.getByText('Masuk ke akun Anda')).toBeVisible();
    } else {
      // On desktop, desktop-specific content should be visible
      await expect(page.getByText('Selamat Datang')).toBeVisible();
    }
  });
});
