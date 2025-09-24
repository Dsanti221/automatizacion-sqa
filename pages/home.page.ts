import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://www.floristeriamundoflor.com', { waitUntil: 'domcontentloaded' });
  }

  private async goToCategory(name: string) {
    const link = this.page.locator('#primary-menu').getByRole('link', { name });
    await expect(link).toBeVisible({ timeout: 10000 });
    await link.scrollIntoViewIfNeeded();
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'networkidle' }),
      link.click(),
    ]);
  }

  async goToAmor() {
    await this.goToCategory('Amor');
  }

  async goToCumple() {
    await this.goToCategory('Cumpleaños');
  }
}