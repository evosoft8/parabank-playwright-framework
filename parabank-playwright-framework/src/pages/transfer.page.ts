import { expect } from '@playwright/test';
import { BasePage } from './base.page';

export class TransferPage extends BasePage {
  protected readonly path = 'transfer.htm';
  readonly amount = this.content.locator('#amount');
  readonly fromAccount = this.content.locator('#fromAccountId');
  readonly toAccount = this.content.locator('#toAccountId');
  readonly submit = this.content.getByRole('button', { name: 'Transfer' });
  readonly result = this.content.locator('#showResult');
  readonly error = this.content.locator('#showError');

  async transfer(amount: string, from: number, to: number): Promise<void> {
    // Wait for the AJAX-loaded options before interacting.
    await expect(this.toAccount.locator(`option[value="${to}"]`)).toBeAttached();
    await this.amount.fill(amount);
    await this.fromAccount.selectOption(String(from));
    await this.toAccount.selectOption(String(to));
    await this.submit.click();
  }
}
