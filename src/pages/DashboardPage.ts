import { Page, Locator, expect } from '@playwright/test';
import { LoginPage } from './LoginPage';

export class DashboardPage extends LoginPage {
  readonly page: Page;
  readonly dashboardHeader: Locator;
  readonly userDropdown: Locator;
  readonly logoutOption: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.dashboardHeader = page.getByRole('heading', { name: /dashboard/i });
    this.userDropdown = page.locator('.oxd-userdropdown-name');
    this.logoutOption = page.getByRole('menuitem', { name: /logout/i });
  }

  async verifyDashboardLoaded() {
    await expect(this.dashboardHeader).toBeVisible();
    await expect(this.userDropdown).toBeVisible();
  }

  async verifyDashboardLoadedIsNotVisible() {
    await expect(this.dashboardHeader).not.toBeVisible();
    await expect(this.userDropdown).not.toBeVisible();
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutOption.click();
  }

  async verifyLoggedOut() {
    await this.waitForPageLoad();
    await expect(this.page).toHaveURL(/auth\/login/);
  }
}
