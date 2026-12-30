import { money } from '../../src/data/money';
import { test, expect } from '../../src/fixtures/test';

test.describe('Transfer funds', () => {
  test('moves money between own accounts @smoke', async ({ session, api, transferPage }) => {
    const target = await api.createAccount(session.customerId, session.account.id);
    const source = await api.getAccount(session.account.id);

    await transferPage.goto();
    await transferPage.transfer('25', source.id, target.id);

    await expect(transferPage.result).toContainText(
      `${money(25)} has been transferred from account #${source.id} to account #${target.id}.`,
    );
    // The UI message alone is not proof: confirm both balances changed.
    expect((await api.getAccount(source.id)).balance).toBeCloseTo(source.balance - 25, 2);
    expect((await api.getAccount(target.id)).balance).toBeCloseTo(target.balance + 25, 2);
  });

  // Known defects, found by reading the server code: there is no amount check.
  // test.fail() keeps the suite green while they exist and flags them once fixed.
  for (const { title, amount } of [
    { title: 'rejects a transfer larger than the balance', amount: '999999' },
    { title: 'rejects a negative amount', amount: '-50' },
  ]) {
    test(title, { tag: '@known-defect' }, async ({ session, api, transferPage }) => {
      test.fail(true, 'ParaBank accepts this transfer');
      const target = await api.createAccount(session.customerId, session.account.id);
      await transferPage.goto();
      await transferPage.transfer(amount, session.account.id, target.id);
      // Wait for either outcome so the assertion below is the only thing that can fail.
      await expect(transferPage.result.or(transferPage.error)).toBeVisible();
      await expect(transferPage.result).toBeHidden();
    });
  }
});
