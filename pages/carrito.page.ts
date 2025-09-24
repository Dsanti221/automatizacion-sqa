import { Page, expect } from '@playwright/test';

export class CarritoPage {
  constructor(private page: Page) {}

  async irAlCarrito() {
    await this.page.goto('https://www.floristeriamundoflor.com/carrito/', { waitUntil: 'domcontentloaded' });
    await expect(this.page.locator('h1')).toHaveText(/Carrito/i);
  }

  async validarNumeroItems(cantidad: number) {
    const items = await this.page.locator('tr.woocommerce-cart-form__cart-item').count();
    expect(items).toBe(cantidad);
  }

  async obtenerNombreProducto(index: number) {
    return (await this.page.locator('tr.woocommerce-cart-form__cart-item td.product-name a').nth(index).innerText()).trim();
  }

  async obtenerPrecioProducto(index: number) {
    return (await this.page.locator('tr.woocommerce-cart-form__cart-item td.product-price .woocommerce-Price-amount').nth(index).innerText()).trim();
  }
}