import { test, expect } from '../fixtures/customfixtures.js'
import user from '../test-data/testData.json'
import { userData } from '../test-data/testData.js'
import {checkoutData} from '../utils/fakerData.js'

for (const user of userData){
    if(user.testname.includes("Valid Login")) {
// for (let i = 0; i< userData.length; i++){
//     const user = userData[1];

test(`SauceDemo - Complete E2E Purchase Flow using ${user.username}`, async ({ page, loginPage, productsPage, cartPage, checkoutPage}) => {

    const fakerData = checkoutData('male');
    console.log(fakerData)
    // Test Implementation
    await loginPage.navigate();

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
    await checkoutPage.enterCustomerDetails(fakerData.firstName, fakerData.lastName, fakerData.postalCode);

    await checkoutPage.continueCheckout();

    await expect(checkoutPage.subtotal).toHaveText('Item total: $29.99');

    await expect(checkoutPage.tax).toHaveText('Tax: $2.40');

    await expect(checkoutPage.total).toHaveText('Total: $32.39');

    await checkoutPage.finishOrder();

    await expect(checkoutPage.confirmationMessage).toHaveText(user.expectedMessage);

    await expect(checkoutPage.confirmationDescription).toContainText('Your order has been dispatched');

    await checkoutPage.backToProducts();

})


    }

}

test.only('Invalid Username', async({loginPage})=>{

    await loginPage.navigate()
    await loginPage.login("admin", "secret_sauce")

})