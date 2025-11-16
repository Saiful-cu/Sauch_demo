const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require("../pages/CartPage");

test('User adds a product and sees correct item in cart', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    await login.goto('/');
    await login.login('standard_user', 'secret_sauce');

    const name = await inventory.addFirstItemToCart();
    await inventory.openCart();

    const cartName = await cart.getCartItemName();
    expect(cartName).toBe(name);

    await cart.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
});
