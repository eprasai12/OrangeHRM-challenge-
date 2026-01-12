import { Page, Locator,expect  } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.getByRole('textbox', { name: /username/i });
    this.password = page.getByRole('textbox', { name: /password/i });
    this.loginButton = page.getByRole('button', { name: /login/i });
    this.errorMessage = page.getByRole('alert');
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForLoadState('networkidle');
  }

  async navigate() {
    await this.waitForPageLoad();
    await this.page.goto('/web/index.php/auth/login');
  }

  async login(user: string, pass: string) {
    await this.waitForPageLoad();
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }

  async verifyInvalidLogin() {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toHaveText(/invalid credentials/i);
    await expect(this.page).toHaveURL(/auth\/login/);

  }
}
