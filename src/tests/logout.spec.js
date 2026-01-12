import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { credentials } from '../data/testData';

test.describe('Session Handling', () => {

  test('User should be logged out and session invalidated', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    // Step 1: Login
    await loginPage.navigate();
    await loginPage.login(
      credentials.admin.username,
      credentials.admin.password
    );

    // Step 2: Logout
    await dashboardPage.logout();

    // Step 3: Verify redirected to login page
    await dashboardPage.verifyLoggedOut();

    // Step 4: Browser back should NOT restore session
    await page.goBack();

    await expect(page).toHaveURL(/auth\/login/);
    await expect(page.getByRole('textbox', { name: /username/i })).toBeVisible();
  });

});
