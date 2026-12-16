import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';


test.beforeEach('Login Hooks', async({page})=>{

    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('standard_user','secret_sauce');

})

test('Successful Login Test' , async ({page})=>{

    await expect(page).toHaveURL(/inventory/)
   
})

test('Add product to Cart' , async ({page})=>{

    const productsPage = new ProductsPage(page);
    await productsPage.addProductToCart('sauce-labs-backpack');

})


test('Open Cart without adding any product' , async ({page})=>{

    const productsPage = new ProductsPage(page);
    await productsPage.openCart()
    
})

test('Verify Products in Cart Page' , async ({page})=>{

    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addProductToCart('sauce-labs-backpack');
    await productsPage.addProductToCart('sauce-labs-bike-light');
    await productsPage.openCart();
    await expect(cartPage.productName.first()).toHaveText('Sauce Labs Backpack')
    await expect(cartPage.productName.last()).toHaveText('Sauce Labs Bike Light')
    

})

test('Checkout' , async ({page})=>{

    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.openCart();
    await cartPage.clickCheckout()   

})

test('Logout from Products Page' , async ({page})=>{

    const productsPage = new ProductsPage(page);

    await productsPage.logout()

})


test('Logout from Cart Page' , async ({page})=>{

    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.openCart();
    await cartPage.logout()

})


test('Logout from Checkout Page' , async ({page})=>{

    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await productsPage.openCart();
    await cartPage.clickCheckout();
    await checkoutPage.logout();

})