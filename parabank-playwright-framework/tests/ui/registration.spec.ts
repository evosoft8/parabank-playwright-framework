import { buildUser } from '../../src/data/user.factory';
import { test, expect } from '../../src/fixtures/test';

test.describe('Registration', () => {
  test.beforeEach(async ({ registerPage }) => registerPage.goto());

  test('new customer can sign up @smoke', async ({ registerPage }) => {
    const user = buildUser();
    await registerPage.register(user);
    await expect(registerPage.heading(`Welcome ${user.username}`)).toBeVisible();
  });

  test('required fields are validated', async ({ registerPage }) => {
    await registerPage.submit.click();
    const expected = {
      'customer.firstName': 'First name is required.',
      'customer.lastName': 'Last name is required.',
      'customer.address.street': 'Address is required.',
      'customer.ssn': 'Social Security Number is required.',
      'customer.username': 'Username is required.',
      repeatedPassword: 'Password confirmation is required.',
    };
    for (const [field, message] of Object.entries(expected)) {
      await expect.soft(registerPage.errorFor(field)).toHaveText(message);
    }
  });

  test('mismatched passwords are rejected', async ({ registerPage }) => {
    await registerPage.register(buildUser(), 'something-else');
    await expect(registerPage.errorFor('repeatedPassword')).toHaveText('Passwords did not match.');
  });

  test('duplicate username is rejected', async ({ registerPage, registeredUser }) => {
    await registerPage.register(buildUser({ username: registeredUser.username }));
    await expect(registerPage.errorFor('customer.username')).toHaveText('This username already exists.');
  });
});
