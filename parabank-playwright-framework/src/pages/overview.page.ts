import type { Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class OverviewPage extends BasePage {
  protected readonly path = 'overview.htm';
  readonly table = this.content.locator('#accountTable');

  accountRow(accountId: number): Locator {
    return this.table.getByRole('row').filter({
      has: this.page.getByRole('link', { name: String(accountId), exact: true }),
    });
  }

  balanceOf(accountId: number): Locator {
    return this.accountRow(accountId).getByRole('cell').nth(1);
  }
}
