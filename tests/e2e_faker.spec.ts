import { test, expect } from '@playwright/test';

// import { checkoutData } from '../utils/fakerData.js'
import { createCheckoutData } from '../utils/fakerData.js';

import { LoginPage } from '../pages/LoginPage.js';
import { ProductsPage } from '../pages/ProductsPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';


test('SauceDemo - Complete E2E Purchase Flow', async ({ page }) => {

    // Generate fresh data for this test
    const checkoutData = createCheckoutData('female')

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Step 1: Login
    await loginPage.navigate();

    await loginPage.login('standard_user', 'secret_sauce');   // Hardcoded login test

    await expect(page).toHaveURL(/inventory/);

    // Step 2: Add product to Cart
    await expect(productsPage.pageTitle).toHaveText('Products')

    await productsPage.addProductToCart('sauce-labs-backpack');    

    await expect(productsPage.cartBadge).toHaveText('1');

    // Step 3: Navigate to cart
    await productsPage.openCart();

    await expect(page).toHaveURL(/cart/);

    await expect(cartPage.productName).toHaveText('Sauce Labs Backpack');

    await expect(cartPage.productPrice).toHaveText('$29.99');

    // Step 4: Checkout
    await cartPage.clickCheckout();

    // await page.pause()

    // Step 5: Enter Faker data
    // await checkoutPage.enterCustomerDetails('Hassain', 'Basha', '600028');
    await checkoutPage.enterCustomerDetails(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
    // await page.getByTestId('firstName').fill(checkoutData.firstName)
    // await page.waitForTimeout(1000)
    // await page.getByTestId('lastName').fill(checkoutData.lastName)
    // await page.waitForTimeout(1000)
    // await page.getByTestId('postalCode').fill(checkoutData.postalCode)
    // await page.waitForTimeout(1000)

    await checkoutPage.continueCheckout();
});


