import { test, expect } from '@playwright/test';

test.describe('Profile Management Features', () => {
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
    
    // Navigate to profile page
    await page.click('a[href="/profile"]');
    await expect(page).toHaveURL(/.*profile/);
  });

  test('should display profile page components', async ({ page }) => {
    // Check page title
    await expect(page.locator('h1:has-text("My Profile")')).toBeVisible();
    
    // Check profile sections
    await expect(page.locator('text=Personal Information')).toBeVisible();
    await expect(page.locator('text=Work Information')).toBeVisible();
    await expect(page.locator('text=Skills & Competencies')).toBeVisible();
    
    // Check action buttons
    await expect(page.locator('button:has-text("Edit Profile")')).toBeVisible();
    await expect(page.locator('button:has-text("Change Photo")')).toBeVisible();
  });

  test('should display user profile information', async ({ page }) => {
    // Check user name and basic info
    await expect(page.locator('text=MELINDA RIZKI UTAMI')).toBeVisible();
    await expect(page.locator('text=Kepala Seksi Pengembangan Sistem dan Perencanaan SDM')).toBeVisible();
    await expect(page.locator('text=SDMS')).toBeVisible();
    
    // Check profile photo placeholder
    await expect(page.locator('img[alt*="Profile"], .profile-photo')).toBeVisible();
    
    // Check contact information
    await expect(page.locator('text=melinda.rizki@permata.com')).toBeVisible();
    
    // Check tenure information
    await expect(page.locator('text=4 months')).toBeVisible();
  });

  test('should show personal information section', async ({ page }) => {
    // Check personal information fields
    await expect(page.locator('text=Personal Information')).toBeVisible();
    
    // Should show various personal details
    await expect(page.locator('text=Name:')).toBeVisible();
    await expect(page.locator('text=Email:')).toBeVisible();
    await expect(page.locator('text=Position:')).toBeVisible();
    
    // Check that values are displayed
    await expect(page.locator('text=Melinda Rizki Utami')).toBeVisible();
    await expect(page.locator('text=melinda.rizki@permata.com')).toBeVisible();
  });

  test('should show work information section', async ({ page }) => {
    // Check work information section
    await expect(page.locator('text=Work Information')).toBeVisible();
    
    // Should show work-related details
    await expect(page.locator('text=Department:')).toBeVisible();
    await expect(page.locator('text=Level:')).toBeVisible();
    await expect(page.locator('text=Manager')).toBeVisible();
    await expect(page.locator('text=SDMS')).toBeVisible();
    
    // Should show performance metrics
    await expect(page.locator('text=Performance:')).toBeVisible();
    await expect(page.locator('text=85%')).toBeVisible();
  });

  test('should display skills and competencies', async ({ page }) => {
    // Check skills section
    await expect(page.locator('text=Skills & Competencies')).toBeVisible();
    
    // Should show various skills
    await expect(page.locator('text=Project Management')).toBeVisible();
    await expect(page.locator('text=System Development')).toBeVisible();
    await expect(page.locator('text=Team Leadership')).toBeVisible();
    
    // Should show skill levels or ratings
    const skillElements = page.locator('.skill-item, .skill-tag, .bg-purple-100, .bg-blue-100');
    await expect(skillElements.first()).toBeVisible();
  });

  test('should enable profile editing', async ({ page }) => {
    // Click edit profile button
    await page.click('button:has-text("Edit Profile")');
    
    // Should show edit mode or modal
    await expect(page.locator('text=Edit Profile, text=Update Profile')).toBeVisible();
    
    // Should show editable fields
    const editableFields = page.locator('input[type="text"], input[type="email"], textarea');
    await expect(editableFields.first()).toBeVisible();
    
    // Should show save/cancel buttons
    await expect(page.locator('button:has-text("Save"), button:has-text("Update")')).toBeVisible();
    await expect(page.locator('button:has-text("Cancel")')).toBeVisible();
    
    // Test editing a field
    const nameField = page.locator('input[value*="Melinda"], input[placeholder*="name"]').first();
    if (await nameField.isVisible()) {
      await nameField.clear();
      await nameField.fill('Melinda Rizki Utami Updated');
    }
    
    // Save changes
    await page.click('button:has-text("Save"), button:has-text("Update")');
    
    // Should show success message or updated information
    await expect(page.locator('text=Profile updated, text=Changes saved')).toBeVisible();
  });

  test('should handle photo upload simulation', async ({ page }) => {
    // Click change photo button
    await page.click('button:has-text("Change Photo")');
    
    // Should show photo upload interface
    await expect(page.locator('input[type="file"], text=Upload Photo, text=Choose File')).toBeVisible();
    
    // Simulate file selection (mock)
    const fileInput = page.locator('input[type="file"]');
    if (await fileInput.isVisible()) {
      // In a real test, you would upload an actual file
      // For now, we just verify the interface is present
      await expect(fileInput).toBeVisible();
    }
    
    // Should show upload/cancel options
    await expect(page.locator('button:has-text("Upload"), button:has-text("Save Photo")')).toBeVisible();
    await expect(page.locator('button:has-text("Cancel")')).toBeVisible();
  });

  test('should show career progression information', async ({ page }) => {
    // Check if career information is displayed
    await expect(page.locator('text=Career Path, text=Career Progression')).toBeVisible();
    
    // Should show career timeline or progression
    const careerElements = page.locator('.career-step, .timeline, .progression');
    if (await careerElements.count() > 0) {
      await expect(careerElements.first()).toBeVisible();
    }
    
    // Should show current and future roles
    await expect(page.locator('text=Current, text=Future, text=Next')).toBeVisible();
  });

  test('should display performance statistics', async ({ page }) => {
    // Check performance section
    await expect(page.locator('text=Performance')).toBeVisible();
    await expect(page.locator('text=85%')).toBeVisible();
    
    // Should show performance indicators
    const performanceElements = page.locator('.performance-bar, .progress-bar, .bg-green-500');
    if (await performanceElements.count() > 0) {
      await expect(performanceElements.first()).toBeVisible();
    }
    
    // Should show performance metrics
    await expect(page.locator('text=My Performance')).toBeVisible();
  });

  test('should handle responsive design', async ({ page }) => {
    // Test mobile view
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Should still show main components
    await expect(page.locator('h1:has-text("My Profile")')).toBeVisible();
    await expect(page.locator('text=MELINDA RIZKI UTAMI')).toBeVisible();
    
    // Sections should be responsive
    await expect(page.locator('text=Personal Information')).toBeVisible();
    await expect(page.locator('text=Work Information')).toBeVisible();
    
    // Action buttons should be accessible
    await expect(page.locator('button:has-text("Edit Profile")')).toBeVisible();
  });

  test('should show direct reports information', async ({ page }) => {
    // Check if direct reports are shown
    await expect(page.locator('text=Direct Reports, text=Team Members')).toBeVisible();
    
    // Should show number of direct reports
    await expect(page.locator('text=2')).toBeVisible(); // Based on mock data
    
    // Should show team information
    const teamElements = page.locator('.team-member, .direct-report');
    if (await teamElements.count() > 0) {
      await expect(teamElements.first()).toBeVisible();
    }
  });

  test('should display achievements and certifications', async ({ page }) => {
    // Check achievements section
    await expect(page.locator('text=Achievement, text=Certification')).toBeVisible();
    
    // Should show professional certifications
    await expect(page.locator('text=PMP, text=SHRM-CP, text=Scrum Master')).toBeVisible();
    
    // Should show achievements list
    const achievementElements = page.locator('.achievement, .certification, .badge');
    if (await achievementElements.count() > 0) {
      await expect(achievementElements.first()).toBeVisible();
    }
  });

  test('should show goals and development plans', async ({ page }) => {
    // Check goals section
    await expect(page.locator('text=Goals, text=Development')).toBeVisible();
    
    // Should show current goals
    await expect(page.locator('text=Complete MBA Program')).toBeVisible();
    await expect(page.locator('text=Implement AI-based HR Analytics')).toBeVisible();
    
    // Should show progress indicators
    const progressElements = page.locator('.progress, .goal-progress');
    if (await progressElements.count() > 0) {
      await expect(progressElements.first()).toBeVisible();
    }
  });

  test('should validate form inputs during editing', async ({ page }) => {
    // Enter edit mode
    await page.click('button:has-text("Edit Profile")');
    
    // Try to clear required fields
    const nameField = page.locator('input[value*="Melinda"], input[placeholder*="name"]').first();
    if (await nameField.isVisible()) {
      await nameField.clear();
      
      // Try to save with empty required field
      await page.click('button:has-text("Save"), button:has-text("Update")');
      
      // Should show validation error
      await expect(page.locator('text=required, text=cannot be empty, text=invalid')).toBeVisible();
    }
    
    // Cancel editing
    await page.click('button:has-text("Cancel")');
    
    // Should return to view mode
    await expect(page.locator('button:has-text("Edit Profile")')).toBeVisible();
  });
});
