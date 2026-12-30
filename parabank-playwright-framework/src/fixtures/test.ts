import { test as base } from '@playwright/test';
import { Account, ParaBankClient } from '../api/parabank.client';
import { buildUser, User } from '../data/user.factory';
import { BillPayPage } from '../pages/bill-pay.page';
import { FindTransactionsPage } from '../pages/find-transactions.page';
import { LoginPage } from '../pages/login.page';
import { OpenAccountPage } from '../pages/open-account.page';
import { OverviewPage } from '../pages/overview.page';
import { RegisterPage } from '../pages/register.page';
import { RequestLoanPage } from '../pages/request-loan.page';
import { TransferPage } from '../pages/transfer.page';

export interface Session {
  user: User;
  customerId: number;
  account: Account;
}

interface Fixtures {
  /** API client sharing cookies with `page`. */
  api: ParaBankClient;
  /** A brand-new customer, already logged in on `page`. */
  session: Session;
  /** A registered customer whose session is NOT on `page`. */
  registeredUser: User;
  loginPage: LoginPage;
  registerPage: RegisterPage;
  overviewPage: OverviewPage;
  openAccountPage: OpenAccountPage;
  transferPage: TransferPage;
  billPayPage: BillPayPage;
  requestLoanPage: RequestLoanPage;
  findTransactionsPage: FindTransactionsPage;
}

export const test = base.extend<Fixtures>({
  api: async ({ page }, use) => {
    await use(new ParaBankClient(page.request));
  },

  session: async ({ api }, use) => {
    const user = buildUser();
    await api.register(user);
    const { id } = await api.login(user.username, user.password);
    const [account] = await api.getAccounts(id);
    await use({ user, customerId: id, account });
  },

  registeredUser: async ({ playwright, baseURL }, use) => {
    const context = await playwright.request.newContext({ baseURL });
    const user = buildUser();
    await new ParaBankClient(context).register(user);
    await context.dispose();
    await use(user);
  },

  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  registerPage: async ({ page }, use) => use(new RegisterPage(page)),
  overviewPage: async ({ page }, use) => use(new OverviewPage(page)),
  openAccountPage: async ({ page }, use) => use(new OpenAccountPage(page)),
  transferPage: async ({ page }, use) => use(new TransferPage(page)),
  billPayPage: async ({ page }, use) => use(new BillPayPage(page)),
  requestLoanPage: async ({ page }, use) => use(new RequestLoanPage(page)),
  findTransactionsPage: async ({ page }, use) => use(new FindTransactionsPage(page)),
});

export { expect } from '@playwright/test';
