import type { Locator, Page } from '@playwright/test';

/** Left-hand "Account Services" menu shown to logged-in customers. */
export class NavMenu {
  readonly logOut: Locator;

  constructor(private readonly page: Page) {
    this.logOut = page.getByRole('link', { name: 'Log Out' });
  }

  async goTo(item: 'Open New Account' | 'Accounts Overview' | 'Transfer Funds' | 'Bill Pay'
    | 'Find Transactions' | 'Request Loan'): Promise<void> {
    await this.page.locator('#leftPanel').getByRole('link', { name: item }).click();
  }
}
