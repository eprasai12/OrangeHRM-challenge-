import { test } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { DashboardPage } from '../pages/dashboardPage';
import { credentials } from '../data/testData';

test.describe('Authentication', () => {

  test('Login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    // Step 1: Navigate to login page
    await loginPage.navigate();

    // Step 2: Login with valid credentials
    await loginPage.login(
      credentials.admin.username,
      credentials.admin.password
    );

    // Step 3: Verify dashboard is visible
    await dashboardPage.verifyDashboardLoaded();
  });

  test('Login with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
     const dashboardPage = new DashboardPage(page);

    // Step 1: Navigate to login page
    await loginPage.navigate();

    // Step 2: Enter invalid credentials
    await loginPage.login(
      credentials.invalidUser.username,
      credentials.invalidUser.password
    );

    // Step 3: Verify error message and stay on login page
    await loginPage.verifyInvalidLogin();
    await dashboardPage.verifyDashboardLoadedIsNotVisible();
  });
});
