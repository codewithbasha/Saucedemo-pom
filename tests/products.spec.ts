// Option A: Global auth via storageState in playwright.config.ts
// Option B: Login in beforeEach


import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {

    await page.goto('/inventory.html');
})

test.describe('Inventory', () => {



    test('verify products page after authentication', async ({ page }) => {

        // await page.goto('/inventory.html');

        await expect(page.getByText('Products')).toBeVisible();

        await expect(
            page.getByText('Sauce Labs Backpack')
        ).toBeVisible();
    });

    test('verify shopping cart is accessible', async ({ page }) => {

        // await page.goto('/inventory.html');

        await page.getByTestId('shopping-cart-link').click();

        await expect(page).toHaveURL(/cart.html/);

        await expect(
            page.getByText('Your Cart')
        ).toBeVisible();
    });

})

test('verify Sauce Labs Backpack after authentication', async ({ page }) => {


    await expect(page.getByTestId('title')).toHaveText('Products')

    await expect(
        page.getByText('Sauce Labs Backpack')
    ).toBeVisible();
});


// test('verify Sauce Labs Bike Light after authentication', async ({ page }) => {


//     await expect(page.getByTestId('title')).toHaveText('Products')


//     await expect(
//         page.getByText('Sauce Labs Bike Light')
//     ).toBeVisible();
// });

