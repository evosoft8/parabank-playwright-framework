import { test, expect } from '../../src/fixtures/test';

test.describe('Find transactions', () => {
  test('finds a transfer by amount', async ({ session, api, transferPage, findTransactionsPage }) => {
    const target = await api.createAccount(session.customerId, session.account.id);
    await transferPage.goto();
    await transferPage.transfer('13.37', session.account.id, target.id);
    await expect(transferPage.result).toBeVisible();

    await findTransactionsPage.goto();
    await findTransactionsPage.findByAmount(session.account.id, '13.37');

    await expect(findTransactionsPage.results).toHaveCount(1);
    await expect(findTransactionsPage.results).toContainText(['Funds Transfer Sent']);
    await expect(findTransactionsPage.results).toContainText(['$13.37']);
  });
});
