import { Page, Locator, expect } from '@playwright/test';
import { LoginPage } from './LoginPage';

export class EmployeeListPage extends LoginPage {
  readonly page: Page;
  readonly employeeListTab: Locator;
  readonly searchName: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;

    this.employeeListTab = page.getByRole('link', { name: /employee list/i });
    this.searchName = page.locator("//label[normalize-space(text())='Employee Name']//parent::div//following-sibling::div//input");
    this.searchButton = page.getByRole('button', { name: /search/i });
  }

  async searchEmployee(name: string) {
    await this.waitForPageLoad();
    await this.employeeListTab.click();
    await this.waitForPageLoad();
    await this.searchName.fill(name);
    await this.waitForPageLoad();
    await this.page.locator(`//span[normalize-space()='${name}']`).click();
    await this.searchButton.click();
  }

  async verifyEmployeeVisible(name: string) {
    await this.waitForPageLoad();
    await expect(this.page.getByText(name)).toBeVisible();
  }
}
