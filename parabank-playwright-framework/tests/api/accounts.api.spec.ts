import { test, expect } from '../../src/fixtures/test';

test.describe('Accounts REST API', () => {
  test('a new customer has one checking account @smoke', async ({ api, session }) => {
    const accounts = await api.getAccounts(session.customerId);
    expect(accounts).toEqual([
      expect.objectContaining({ customerId: session.customerId, type: 'CHECKING' }),
    ]);
  });

  test('opening an account preserves the total balance', async ({ api, session }) => {
    await api.createAccount(session.customerId, session.account.id);
    const accounts = await api.getAccounts(session.customerId);
    expect(accounts).toHaveLength(2);
    const total = accounts.reduce((sum, a) => sum + a.balance, 0);
    expect(total).toBeCloseTo(session.account.balance, 2);
  });

  test('unknown account is not returned', async ({ request }) => {
    const response = await request.get('services/bank/accounts/999999999', {
      headers: { Accept: 'application/json' },
    });
    expect(response.ok()).toBeFalsy();
  });
});
