// Option A: Global auth via storageState in playwright.config.ts
// Option B: Login in beforeEach


import { test, expect, Browser, BrowserContext, Page } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

// let browser: Browser;
let context: BrowserContext;
let page: Page;


test.beforeEach(async ({ browser }) => {

    // Create a fresh browser context
    const loginContext = await browser.newContext()

    // Create a new page
    const loginPage = await loginContext.newPage();

    // Navigate to SauceDemo
    await loginPage.goto('/');

    // Enter Username
    await loginPage.getByPlaceholder('Username').fill('standard_user')
    // Enter Password
    await loginPage.getByPlaceholder('Password').fill('secret_sauce')
    // Click Login
    await loginPage.getByTestId('login-button').click()

    // Assert we actually reached an authed state
    // Verify Successful login
    await expect(loginPage).toHaveURL(/inventory/)
    await expect(loginPage.getByText('Products')).toBeVisible()

    // Persist cookies + localStorage + IndexedDB
    // Save authentication state
    await loginContext.storageState({ path: authFile })

    await loginContext.close()

    // Create a new authenticated context
    context = await browser.newContext({ storageState: authFile })

    // Create authenticated age
    page = await context.newPage();


})

// Test 1

test('verify products page after authentication', async ({  }) => {

    await page.goto('/inventory.html');

    await expect(page.getByText('Products')).toBeVisible();

    await expect(
        page.getByText('Sauce Labs Backpack')
    ).toBeVisible();
});

test('verify shopping cart is accessible', async ({  }) => {

    await page.goto('/inventory.html');

    await page.getByTestId('shopping-cart-link').click();

    await expect(page).toHaveURL(/cart.html/);

    await expect(
        page.getByText('Your Cart')
    ).toBeVisible();
});



test('verify Sauce Labs Backpack after authentication', async ({  }) => {

    await page.goto('/inventory.html');

    await expect(page.getByText('Products')).toBeVisible();

    await expect(
        page.getByText('Sauce Labs Backpack')
    ).toBeVisible();
});


test('verify Sauce Labs Bike Light after authentication', async ({  }) => {

    await page.goto('/inventory.html');

    await expect(page.getByText('Products')).toBeVisible();

    await expect(
        page.getByText('Sauce Labs Bike Light')
    ).toBeVisible();
});

// After every test

test.afterEach(async()=>{
    await context.close()
})
