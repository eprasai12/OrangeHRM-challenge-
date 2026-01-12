import { Page, Locator, expect } from '@playwright/test';
import { LoginPage } from './LoginPage';

export class AddEmployeePage extends LoginPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly saveButton: Locator;
  readonly successToast: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.firstName = page.getByRole('textbox', { name: /first name/i });
    this.lastName = page.getByRole('textbox', { name: /last name/i });
    this.saveButton = page.getByRole('button', { name: /save/i });

    // OrangeHRM success toast
    this.successToast = page.locator('.oxd-toast--success');
  }

  async addEmployee(first: string, last: string) {
    await this.waitForPageLoad();
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.saveButton.click();
  }

  async verifyEmployeeCreated() {
    await this.waitForPageLoad();
    await expect(this.successToast).toBeVisible();
    await expect(this.successToast).toHaveText(/successfully saved/i);
  }
}
