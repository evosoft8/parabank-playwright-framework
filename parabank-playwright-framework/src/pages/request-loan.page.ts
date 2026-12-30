import { BasePage } from './base.page';

export class RequestLoanPage extends BasePage {
  protected readonly path = 'requestloan.htm';
  readonly amount = this.content.locator('#amount');
  readonly downPayment = this.content.locator('#downPayment');
  readonly fromAccount = this.content.locator('#fromAccountId');
  readonly submit = this.content.getByRole('button', { name: 'Apply Now' });
  readonly status = this.content.locator('#loanStatus');
  readonly denialReason = this.content.locator('#loanRequestDenied p.error');

  async apply(amount: string, downPayment: string, fromAccountId: number): Promise<void> {
    await this.amount.fill(amount);
    await this.downPayment.fill(downPayment);
    await this.fromAccount.selectOption(String(fromAccountId));
    await this.submit.click();
  }
}
