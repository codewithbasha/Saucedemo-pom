// Option A: Global auth via storageState in playwright.config.ts
// Option B: Login in beforeEach


import { test, expect } from '@playwright/test';

test.describe('Inventory', () => {
    test.describe.configure({ mode: 'parallel' });
    
    test.beforeEach(async ({ page }) => {
        await page.goto('/inventory.html');
    })

    test('verify products page after authentication', async ({ page }, testInfo) => {
         console.log('workerIndex:', testInfo.workerIndex);
        //   await page.goto('/inventory.html');

        await expect(page.getByText('Products')).toBeVisible();

        await expect(
            page.getByText('Sauce Labs Backpack')
        ).toBeVisible();
    });

    test('verify shopping cart is accessible', async ({ page }, testInfo) => {
        console.log('workerIndex:', testInfo.workerIndex);
        // to print the current worker number, and see if the two tests run in the same worker:
        //   await page.goto('/inventory.html');

        await page.getByTestId('shopping-cart-link').click();

        await expect(page).toHaveURL(/cart.html/);

        await expect(
            page.getByText('Your Cart')
        ).toBeVisible();
    });
})

/*

 test('verify products page after authentication', async ({ page }) => {
         
        await page.goto('/inventory.html');

        await expect(page.getByText('Products')).toBeVisible();

        await expect(
            page.getByText('Sauce Labs Backpack')
        ).toBeVisible();
    });



 test('verify Sauce Labs Bike Light after authentication', async ({ page }) => {
         
        await page.goto('/inventory.html');

        await expect(page.getByText('Products')).toBeVisible();

        await expect(
            page.getByText('Sauce Labs Bike Light')
        ).toBeVisible();
    });

 test('verify Sauce Labs Bike Light after authentication', async ({ page }) => {
         
        await page.goto('/inventory.html');

        await expect(page.getByText('Products')).toBeVisible();

        await expect(
            page.getByText('Sauce Labs Bike Light')
        ).toBeVisible();
    });
    */