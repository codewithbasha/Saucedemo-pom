// Storage State

import { test as setup, expect } from '@playwright/test'

// File path
const authFile = 'playwright/.auth/user.json';

setup('authenticate as standard_user', async ({page})=>{

    // Open SauceDemo application
    await page.goto('/')   //   ->  / slash represents base URL's root path
    // Enter Username
    await page.getByPlaceholder('Username').fill('standard_user')
    // Enter Password
    await page.getByPlaceholder('Password').fill('secret_sauce')
    // Click Login
    await page.getByTestId('login-button').click()

    // Assert we actually reached an authed state
    // Verify Successful login
    await expect(page).toHaveURL(/inventory/)
    await expect(page.getByText('Products')).toBeVisible()

    // Persist cookies + localStorage + IndexedDB
    // Save authentication state
    await page.context().storageState({path: authFile})
})


// Note : test as setup is for code readability. dependencies: ['setup'] controls execution order.