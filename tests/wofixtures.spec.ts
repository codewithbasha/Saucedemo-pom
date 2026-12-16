import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

const PRODUCT = [
    {id: 'sauce-labs-backpack', name: 'Sauce Labs Backpack'},
    {id: 'sauce-labs-bike-light', name: 'Sauce Labs Bike Light'}
]

test('Successful Login Test' , async ({page})=>{

    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user','secret_sauce');
    await expect(page).toHaveURL(/inventory/)
})


test.describe('Cart', ()=>{
// test.describe('Cart', { tag: '@cart' }, ()=>{
    
test('Adds a product to Cart and updates the cart badge' , async ({page})=>{

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user','secret_sauce');
    // await productsPage.addProductToCart('sauce-labs-backpack');
    await productsPage.addProductToCart(PRODUCT[0].id);
    await expect(productsPage.cartBadge).toHaveText('1')

});

test('shows an empty cart when nothing is added' , async ({page})=>{

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user','secret_sauce');
    await productsPage.openCart()
    await expect(cartPage.cartItems).toHaveCount(0);
    

})

test('Verify Products in Cart Page' , async ({page})=>{

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user','secret_sauce');
    await productsPage.addProductToCart(PRODUCT[0].id);
    await productsPage.openCart();
    // await expect(cartPage.productName).toHaveText('Sauce Labs Backpack')
    await expect(cartPage.productName.first()).toHaveText(PRODUCT[0].name);
    
});

test('Logout from Cart Page returns to the login page' , async ({page})=>{

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user','secret_sauce');
    await expect(page).toHaveURL(/inventory/);
    await productsPage.openCart();
    await productsPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('button', {name: 'Login'})).toBeVisible();

});

});

test('Checkout' , async ({page})=>{

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user','secret_sauce');
    await productsPage.addProductToCart(PRODUCT[1].id);
    await productsPage.openCart();
    await expect(cartPage.productName.first()).toHaveText(PRODUCT[1].name);
    await cartPage.clickCheckout();
    // await checkoutPage.verifyURL(/checkout-step-one/)
    await expect(page).toHaveURL(/checkout-step-one/);

});

test('Logout from Products Page returns to the login page' , async ({page})=>{

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user','secret_sauce');
    await expect(page).toHaveURL(/inventory/);
    await productsPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('button', {name: 'Login'})).toBeVisible();

});

test('Logout from Checkout Page returns to the login page' , async ({page})=>{

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user','secret_sauce');
    await expect(page).toHaveURL(/inventory/);
    await productsPage.openCart();
    await cartPage.clickCheckout();
    await productsPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('button', {name: 'Login'})).toBeVisible();

});