import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.floristeriamundoflor.com/');
  await page.locator('#primary-menu').getByRole('link', { name: 'Amor' }).click();
  await page.getByRole('figure').filter({ hasText: 'Añadir al carrito Vista rá' }).getByRole('link').nth(2).click();
  await page.getByRole('button', { name: 'Añadir al carrito ' }).click();
  await page.getByRole('link', { name: 'Amor' }).click();
  await page.getByRole('link', { name: 'Añadir al carrito: “MDF 00010”' }).click();
  await page.getByRole('button', { name: 'CARRO : $ 389.000' }).click();
  await page.getByRole('button', { name: 'CARRO : $ 389.000' }).click();
});