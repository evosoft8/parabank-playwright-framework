import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  protected readonly path = 'index.htm';
  // ParaBank has no <label> elements, so name attributes are the stable hook.
  readonly username = this.page.locator('input[name="username"]');
  readonly password = this.page.locator('input[name="password"]');
  readonly submit = this.page.getByRole('button', { name: 'Log In' });
  readonly error = this.content.locator('p.error');

  async login(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
  }
}
