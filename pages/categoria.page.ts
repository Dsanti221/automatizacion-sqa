import { Page, expect } from '@playwright/test';

export class CategoriaPage {
  constructor(private page: Page) {}

  async seleccionarProductoPorIndice(indice: number) {
    const item = this.page.locator('ul.products li.product').nth(indice);
    await expect(item).toBeVisible({ timeout: 10000 });
    await item.scrollIntoViewIfNeeded();
    const productLink = item.locator('a').first();
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'networkidle' }),
      productLink.click(),
    ]);
  }
}