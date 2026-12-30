import type { Locator, Page } from '@playwright/test';
import { NavMenu } from '../components/nav-menu';

export abstract class BasePage {
  protected abstract readonly path: string;
  readonly nav: NavMenu;
  /** Scoped to the content column so header and menu text never match. */
  readonly content: Locator;

  constructor(protected readonly page: Page) {
    this.nav = new NavMenu(page);
    this.content = page.locator('#rightPanel');
  }

  async goto(): Promise<void> {
    await this.page.goto(this.path);
  }

  heading(name: string): Locator {
    return this.content.getByRole('heading', { name });
  }
}
