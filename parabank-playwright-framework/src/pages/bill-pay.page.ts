import type { Locator } from '@playwright/test';
import { BasePage } from './base.page';

export interface Payment {
  payeeName: string;
  accountNumber: string;
  verifyAccountNumber?: string;
  amount: string;
  fromAccountId: number;
}

export class BillPayPage extends BasePage {
  protected readonly path = 'billpay.htm';
  readonly form = this.content.locator('#billpayForm');
  readonly result = this.content.locator('#billpayResult');
  readonly submit = this.form.getByRole('button', { name: 'Send Payment' });

  // The phone input has a random id and class on every load: use name only.
  private input(name: string): Locator {
    return this.form.locator(`[name="${name}"]`);
  }

  validationError(key: string): Locator {
    return this.form.locator(`#validationModel-${key}`);
  }

  async pay(p: Payment): Promise<void> {
    await this.input('payee.name').fill(p.payeeName);
    await this.input('payee.address.street').fill('1 Payee Street');
    await this.input('payee.address.city').fill('Billtown');
    await this.input('payee.address.state').fill('NY');
    await this.input('payee.address.zipCode').fill('10001');
    await this.input('payee.phoneNumber').fill('5550199');
    await this.input('payee.accountNumber').fill(p.accountNumber);
    await this.input('verifyAccount').fill(p.verifyAccountNumber ?? p.accountNumber);
    await this.input('amount').fill(p.amount);
    await this.input('fromAccountId').selectOption(String(p.fromAccountId));
    await this.submit.click();
  }
}
