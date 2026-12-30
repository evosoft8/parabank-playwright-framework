import { money } from '../../src/data/money';
import { test, expect } from '../../src/fixtures/test';

test.describe('Accounts', () => {
  test('overview shows the balance reported by the API @smoke', async ({ session, overviewPage }) => {
    await overviewPage.goto();
    await expect(overviewPage.balanceOf(session.account.id)).toHaveText(money(session.account.balance));
  });

  test('customer can open a savings account', async ({ session, api, openAccountPage, overviewPage }) => {
    await openAccountPage.goto();
    const newId = await openAccountPage.open('SAVINGS');

    const account = await api.getAccount(newId);
    expect(account.type).toBe('SAVINGS');
    expect(account.customerId).toBe(session.customerId);

    await openAccountPage.nav.goTo('Accounts Overview');
    await expect(overviewPage.accountRow(newId)).toBeVisible();
  });
});
