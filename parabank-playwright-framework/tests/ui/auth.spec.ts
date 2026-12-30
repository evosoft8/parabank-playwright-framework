import { test, expect } from '../../src/fixtures/test';

test.describe('Authentication', () => {
  test('registered customer can log in and out @smoke', async ({ loginPage, overviewPage, registeredUser }) => {
    await loginPage.goto();
    await loginPage.login(registeredUser.username, registeredUser.password);
    await expect(overviewPage.heading('Accounts Overview')).toBeVisible();

    await overviewPage.nav.logOut.click();
    await expect(loginPage.submit).toBeVisible();
  });

  test('wrong password is rejected', async ({ loginPage, registeredUser }) => {
    await loginPage.goto();
    await loginPage.login(registeredUser.username, 'not-the-password');
    await expect(loginPage.error).toHaveText('The username and password could not be verified.');
  });

  test('empty credentials are rejected', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('', '');
    await expect(loginPage.error).toHaveText('Please enter a username and password.');
  });
});
