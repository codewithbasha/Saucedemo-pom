import {test, expect} from '../fixtures/customfixtures'

const PRODUCT = [
    {id: 'sauce-labs-backpack', name: 'Sauce Labs Backpack'},
    {id: 'sauce-labs-bike-light', name: 'Sauce Labs Bike Light'}
]

test('Complete the purchase - with Fixtures', async ({loggedInUser, loginPage, productsPage, cartPage, checkoutPage})=>{


    await productsPage.addProductToCart(PRODUCT[0].id);
    await expect(productsPage.cartBadge).toHaveText('1')
    await productsPage.openCart()
    await expect(cartPage.cartItems).toHaveCount(1);
    await cartPage.clickCheckout();
    await checkoutPage.verifyURL(/checkout-step-one/);
    await checkoutPage.enterCustomerDetails('Hassain','Basha','600028');
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyURL(/checkout-step-two/);
    await checkoutPage.finishOrder();
    await expect(checkoutPage.confirmationMessage).toHaveText('Thank you for your order!')
    await expect(checkoutPage.confirmationDescription).toContainText('Your order has been dispatched');
    await checkoutPage.logout();
    await expect(loginPage.loginButton).toBeVisible();
    
})


