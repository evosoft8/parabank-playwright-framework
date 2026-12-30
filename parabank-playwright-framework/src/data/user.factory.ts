import { randomUUID } from 'node:crypto';

export interface User {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  ssn: string;
  username: string;
  password: string;
}

/** Builds a unique customer so tests never depend on pre-existing data. */
export function buildUser(overrides: Partial<User> = {}): User {
  const id = randomUUID().replace(/-/g, '').slice(0, 12);
  return {
    firstName: 'Test',
    lastName: `User${id.slice(0, 5)}`,
    street: '123 Automation Ave',
    city: 'Testville',
    state: 'CA',
    zipCode: '90210',
    phone: '5550100',
    ssn: '000-00-0000',
    username: `qa_${id}`,
    password: `Pw!${id}`,
    ...overrides,
  };
}
