import { test, expect } from '../fixtures/customfixtures'

test('Successful Login Test', async ({ page, loggedInUser }) => {

    await expect(page).toHaveURL(/inventory/)
})


test('Add product to Cart', async ({ loggedInUser, productsPage }) => {

    await productsPage.addProductToCart('sauce-labs-backpack');

})

test('Open Cart without adding any product', async ({ loggedInUser, productsPage }) => {

    await productsPage.openCart()

})

test('Verify Products in Cart Page', async ({ loggedInUser, productsPage, cartPage }) => {


    await productsPage.addProductToCart('sauce-labs-backpack');
    await productsPage.openCart();
    await expect(cartPage.productName).toHaveText('Sauce Labs Backpack')

})

test('Checkout', async ({ loggedInUser, productsPage, cartPage }) => {

    await productsPage.openCart();
    await cartPage.clickCheckout();

})

test('Logout from Products Page', async ({ loggedInUser, productsPage }) => {

    await productsPage.logout()

})

