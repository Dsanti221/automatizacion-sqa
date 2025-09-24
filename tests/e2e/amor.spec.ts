import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/home.page';
import { CategoriaPage } from '../../pages/categoria.page';
import { ProductoPage } from '../../pages/producto.page';
import { CarritoPage } from '../../pages/carrito.page';

test.describe('Escenario 1 - Amor', () => {
  test('Agregar 2 productos al carrito y validar', async ({ page }) => {
    const home = new HomePage(page);
    const categoria = new CategoriaPage(page);
    const producto = new ProductoPage(page);
    const carrito = new CarritoPage(page);

    // 1. Ir al home
    await home.goto();

    // 2. Entrar en la categoría Amor
    await home.goToAmor();

    // 3. Seleccionar primer producto
    await categoria.seleccionarProductoPorIndice(0);
    const nombre1 = await producto.obtenerNombre();
    const precio1 = await producto.obtenerPrecio();
    await producto.agregarAlCarrito();

    // 4. Volver a Amor
    await home.goToAmor();

    // 5. Seleccionar segundo producto
    await categoria.seleccionarProductoPorIndice(1);
    const nombre2 = await producto.obtenerNombre();
    const precio2 = await producto.obtenerPrecio();
    await producto.agregarAlCarrito();

    // 6. Ir al carrito
    await carrito.irAlCarrito();

    // 7. Validaciones
    await carrito.validarNumeroItems(2);

    // Validar nombres
    const nombreCarrito1 = await carrito.obtenerNombreProducto(0);
    const nombreCarrito2 = await carrito.obtenerNombreProducto(1);
    expect(nombreCarrito1).toContain(nombre1);
    expect(nombreCarrito2).toContain(nombre2);

    // Validar precios
    const precioCarrito1 = await carrito.obtenerPrecioProducto(0);
    const precioCarrito2 = await carrito.obtenerPrecioProducto(1);
    expect(precioCarrito1).toContain(precio1);
    expect(precioCarrito2).toContain(precio2);

    // Validar subtotal = suma de precios
    const subtotalText = await page.locator('tr.cart-subtotal .woocommerce-Price-amount').innerText();
    const subtotalNum = parseInt(subtotalText.replace(/[^\d]/g, ''), 10);
    const sumaPrecios = [precio1, precio2]
      .map(p => parseInt(p.replace(/[^\d]/g, ''), 10))
      .reduce((a, b) => a + b, 0);

    expect(subtotalNum).toBe(sumaPrecios);
  });
});