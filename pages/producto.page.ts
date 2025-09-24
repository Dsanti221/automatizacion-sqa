import { Page, expect } from '@playwright/test';

export class ProductoPage {
  constructor(private page: Page) {}

  async obtenerNombre() {
    return (await this.page.locator('h1.product_title').innerText()).trim();
  }

  async obtenerPrecio() {
    return (await this.page.locator('p.price .woocommerce-Price-amount').innerText()).trim();
  }

  async agregarAlCarrito() {
    const btn = this.page.locator('button[name="add-to-cart"], button.single_add_to_cart_button');
    await expect(btn).toBeVisible({ timeout: 10000 });
    
    const addToCartPromise = this.page.waitForResponse(resp =>
      (resp.url().includes('add-to-cart') || resp.url().includes('?add-to-cart=')) && resp.status() < 400
    ).catch(() => null); 
    await Promise.all([ btn.click(), addToCartPromise ]);
    
    await this.page.locator('text=/se ha añadido a tu carrito/i').waitFor({ timeout: 5000 }).catch(() => {});
  }
}