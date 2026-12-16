import { test as base, expect } from '@playwright/test';

// Import all four Page Object Model classes

import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

// Creating a TypeScript interface

type pages = {

    loginPage: LoginPage;  // type declaration - does not create a LoginPage object
    productsPage: ProductsPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    loggedInUser: void;
}


export const test = base.extend<pages>({

    loginPage: async ({ page }, use) => {

        const loginPage = new LoginPage(page);

        await use(loginPage);

    },

    productsPage: async ({ page }, use) => {

        const productsPage = new ProductsPage(page);

        await use(productsPage);

    },


    cartPage: async ({ page }, use) => {

        const cartPage = new CartPage(page);

        await use(cartPage);

    },

    checkoutPage: async ({ page }, use) => {

        const checkoutPage = new CheckoutPage(page);

        await use(checkoutPage);

    },

    loggedInUser: async ({ loginPage }, use) => {

        await loginPage.navigate()
        await loginPage.login('standard_user', 'secret_sauce');

        await use();
    }

})

export { expect };


