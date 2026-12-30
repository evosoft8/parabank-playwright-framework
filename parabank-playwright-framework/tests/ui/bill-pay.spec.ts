import { test, expect } from '../../src/fixtures/test';

test.describe('Bill pay', () => {
  test('pays a bill and debits the account @smoke', async ({ session, api, billPayPage }) => {
    await billPayPage.goto();
    await billPayPage.pay({
      payeeName: 'Electric Co',
      accountNumber: '12345',
      amount: '10.50',
      fromAccountId: session.account.id,
    });

    await expect(billPayPage.result).toContainText(
      `Bill Payment to Electric Co in the amount of $10.50 from account ${session.account.id} was successful.`,
    );
    expect((await api.getAccount(session.account.id)).balance)
      .toBeCloseTo(session.account.balance - 10.5, 2);
  });

  test('rejects account numbers that do not match', async ({ session, billPayPage }) => {
    await billPayPage.goto();
    await billPayPage.pay({
      payeeName: 'Electric Co',
      accountNumber: '12345',
      verifyAccountNumber: '54321',
      amount: '10',
      fromAccountId: session.account.id,
    });
    await expect(billPayPage.validationError('verifyAccount-mismatch')).toBeVisible();
    await expect(billPayPage.result).toBeHidden();
  });
});
