import { APIRequestContext, APIResponse, expect } from '@playwright/test';
import type { User } from '../data/user.factory';

export interface Account {
  id: number;
  customerId: number;
  type: 'CHECKING' | 'SAVINGS' | 'LOAN';
  balance: number;
}

export interface Customer {
  id: number;
  firstName: string;
  lastName: string;
}

const JSON_HEADERS = { Accept: 'application/json' };

/** Thin wrapper over ParaBank's REST services, used for setup and verification. */
export class ParaBankClient {
  constructor(private readonly request: APIRequestContext) {}

  /**
   * There is no REST endpoint for registration, so this submits the web form.
   * The GET is required: it creates the server session that the POST binds to.
   * Side effect: the given request context ends up logged in as this user.
   */
  async register(user: User): Promise<void> {
    await this.request.get('register.htm');
    const response = await this.request.post('register.htm', {
      form: {
        'customer.firstName': user.firstName,
        'customer.lastName': user.lastName,
        'customer.address.street': user.street,
        'customer.address.city': user.city,
        'customer.address.state': user.state,
        'customer.address.zipCode': user.zipCode,
        'customer.phoneNumber': user.phone,
        'customer.ssn': user.ssn,
        'customer.username': user.username,
        'customer.password': user.password,
        repeatedPassword: user.password,
      },
    });
    // A failed registration also returns 200, so check the page content.
    expect(await response.text(), 'registration should succeed').toContain(
      'Your account was created successfully',
    );
  }

  async login(username: string, password: string): Promise<Customer> {
    return this.json(await this.request.get(
      `services/bank/login/${encodeURIComponent(username)}/${encodeURIComponent(password)}`,
      { headers: JSON_HEADERS },
    ));
  }

  async getAccounts(customerId: number): Promise<Account[]> {
    return this.json(await this.request.get(`services/bank/customers/${customerId}/accounts`, {
      headers: JSON_HEADERS,
    }));
  }

  async getAccount(accountId: number): Promise<Account> {
    return this.json(await this.request.get(`services/bank/accounts/${accountId}`, {
      headers: JSON_HEADERS,
    }));
  }

  /** Opens a second account funded from an existing one. type: 0 checking, 1 savings. */
  async createAccount(customerId: number, fromAccountId: number, type: 0 | 1 = 1): Promise<Account> {
    return this.json(await this.request.post('services/bank/createAccount', {
      headers: JSON_HEADERS,
      params: { customerId, newAccountType: type, fromAccountId },
    }));
  }

  private async json<T>(response: APIResponse): Promise<T> {
    expect(response.ok(), `${response.url()} returned ${response.status()}`).toBeTruthy();
    return (await response.json()) as T;
  }
}
