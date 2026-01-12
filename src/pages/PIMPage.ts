import { Page, Locator, expect } from '@playwright/test';
import { LoginPage } from './loginPage';

export class PIMPage extends LoginPage {
  readonly page: Page;
  readonly pimMenu: Locator;
  readonly addEmployeeTab: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;

    this.pimMenu = page.getByRole('link', { name: 'PIM' });
    this.addEmployeeTab = page.getByRole('link', { name: /add employee/i });
  }

  async navigateToAddEmployee() {
    await this.waitForPageLoad();
    await this.pimMenu.click();
    await this.addEmployeeTab.click();
  }
}
