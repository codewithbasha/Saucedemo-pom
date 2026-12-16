
import { test, expect } from '@playwright/test';

test('Verify SauceDemo login', async ({ page }) => {

  await page.goto('/');

  console.log('Viewport:', page.viewportSize());

  await page.getByPlaceholder('Username')
    .fill('standard_user');

  await page.getByPlaceholder('Password')
    .fill('secret_sauce');

  await page.getByRole('button', {
    name: 'Login'
  }).click();

  await expect(page).toHaveURL(/inventory.html/);

  await expect(
    page.getByText('Products')
  ).toBeVisible();

  await page.screenshot({
    path: `screenshots/${test.info().project.name}.png`,
    fullPage: true
  });

});
