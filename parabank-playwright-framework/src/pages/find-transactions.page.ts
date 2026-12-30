import { BasePage } from './base.page';

export class FindTransactionsPage extends BasePage {
  protected readonly path = 'findtrans.htm';
  readonly account = this.content.locator('#accountId');
  readonly amount = this.content.locator('#amount');
  readonly findByAmountButton = this.content.locator('#findByAmount');
  readonly results = this.content.locator('#transactionBody tr');

  async findByAmount(accountId: number, amount: string): Promise<void> {
    await this.account.selectOption(String(accountId));
    await this.amount.fill(amount);
    await this.findByAmountButton.click();
  }
}
