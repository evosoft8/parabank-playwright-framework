import { expect } from '@playwright/test';
import { BasePage } from './base.page';

export class OpenAccountPage extends BasePage {
  protected readonly path = 'openaccount.htm';
  readonly type = this.content.locator('#type');
  readonly fromAccount = this.content.locator('#fromAccountId');
  readonly submit = this.content.getByRole('button', { name: 'Open New Account' });
  readonly newAccountId = this.content.locator('#newAccountId');

  async open(type: 'CHECKING' | 'SAVINGS'): Promise<number> {
    // The dropdown is filled by AJAX; submitting before that breaks the page.
    await expect(this.fromAccount.locator('option')).not.toHaveCount(0);
    await this.type.selectOption({ label: type });
    await this.submit.click();
    await expect(this.newAccountId).toHaveText(/^\d+$/);
    return Number(await this.newAccountId.innerText());
  }
}
