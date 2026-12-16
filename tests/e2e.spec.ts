import { test, expect } from '@playwright/test';

// import user from '../test-data/testData.json'
import { userData } from '../test-data/testData.js'

import { checkoutData } from '../utils/fakerData.js'


import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';


for (const user of userData){
    if(user.testname.includes("Valid Login")) {
// for (let i = 0; i< userData.length; i++){
//     const user = userData[1];

test(`SauceDemo - Complete E2E Purchase Flow using ${user.testname}`, async ({ page }) => {

    const customer = checkoutData('female');
    console.log(customer)

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Test Implementation
    await loginPage.navigate();
    // loginPage.loginButton = page.locator('[data-test="loginbutton"]');

    // await loginPage.login('standard_user', 'secret_sauce');   // Hardcoded login test
    await loginPage.login(user.username, user.password);
    // await loginPage.enterUsername('');
    // await loginPage.enterPassword('');
    // await loginPage.clickLogin()

    await expect(page).toHaveURL(/inventory/);

    await expect(productsPage.pageTitle).toHaveText('Products')

    // const productList = [
    //     'sauce-labs-backpack',
    //     'sauce-labs-bike-light',
    //     'sauce-labs-bolt-t-shirt'
    // ]

    // for (const product of productList){
    //     await productsPage.addProductToCart(product);
    // }

    const productName = 'sauce-labs-backpack'
    await productsPage.addProductToCart(productName);    

    await expect(productsPage.cartBadge).toHaveText('1');

    await productsPage.openCart();

    await expect(page).toHaveURL(/cart/);

    await expect(cartPage.productName).toHaveText('Sauce Labs Backpack');

    await expect(cartPage.productPrice).toHaveText('$29.99');

    await cartPage.clickCheckout();

    // await checkoutPage.enterCustomerDetails('Hassain', 'Basha', '600028');

    await checkoutPage.enterCustomerDetails(customer.firstName, customer.lastName, customer.postalCode );

    await checkoutPage.continueCheckout();

    await expect(checkoutPage.subtotal).toHaveText('Item total: $29.99');

    await expect(checkoutPage.tax).toHaveText('Tax: $2.40');

    await expect(checkoutPage.total).toHaveText('Total: $32.39');

    await checkoutPage.finishOrder();

    await expect(checkoutPage.confirmationMessage).toHaveText(user.expectedMessage);

    await expect(checkoutPage.confirmationDescription).toContainText('Your order has been dispatched');

    await checkoutPage.backToProducts();

})
    // }
}
}
/*

test(`SauceDemo - Valid Login`, async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    // Test Implementation
    await loginPage.navigate();

    await loginPage.login(user.username, user.password);
  
    await expect(page).toHaveURL(/inventory/);

    await expect(productsPage.pageTitle).toHaveText('Products')

})

test(`SauceDemo - Invalid Username`, async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    // Test Implementation
    await loginPage.navigate();

    await loginPage.login(user.username, user.password);
  
    await expect(page).toHaveURL(/inventory/);

    await expect(productsPage.pageTitle).toHaveText('Products')

})


for (const user of userData) {
    if (user.testname.includes("Invalid Username")) {

        test.only(`SauceDemo - ${user.testname + user.username}`, async ({ page }) => {


            const loginPage = new LoginPage(page);
            const productsPage = new ProductsPage(page);

            // Test Implementation
            await loginPage.navigate();


            // await loginPage.login(userData[2].username, userData[2].password);
            await loginPage.login(user.username, user.password);

            await expect(loginPage.errorMessage).toBeVisible()

            const errorMessage = user.errorMessage;

            await expect(loginPage.errorMessage).toContainText(errorMessage);
        })
    }
}
    */