import type { Locator } from '@playwright/test';
import type { User } from '../data/user.factory';
import { BasePage } from './base.page';

export class RegisterPage extends BasePage {
  protected readonly path = 'register.htm';
  readonly submit = this.content.getByRole('button', { name: 'Register' });

  // IDs contain dots, so an attribute selector is clearer than escaping "#a\.b".
  private field(id: string): Locator {
    return this.page.locator(`[id="${id}"]`);
  }

  errorFor(field: string): Locator {
    return this.field(`${field}.errors`);
  }

  async register(user: User, repeatedPassword = user.password): Promise<void> {
    const values: Record<string, string> = {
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
      repeatedPassword,
    };
    for (const [id, value] of Object.entries(values)) {
      await this.field(id).fill(value);
    }
    await this.submit.click();
  }
}
