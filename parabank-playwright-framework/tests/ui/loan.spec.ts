import { test, expect } from '../../src/fixtures/test';

test.describe('Request loan', () => {
  test('denies a loan far above the available funds', async ({ session, requestLoanPage }) => {
    await requestLoanPage.goto();
    await requestLoanPage.apply('10000000', '1', session.account.id);
    await expect(requestLoanPage.status).toHaveText('Denied');
  });

  test('denies a down payment larger than the balance', async ({ session, requestLoanPage }) => {
    await requestLoanPage.goto();
    await requestLoanPage.apply('1000', '999999', session.account.id);
    await expect(requestLoanPage.status).toHaveText('Denied');
    await expect(requestLoanPage.denialReason)
      .toHaveText('You do not have sufficient funds for the given down payment.');
  });
});
