import { expect, type Page } from '@playwright/test';

// Public demo credentials only; never hard-code real credentials in test code.
export async function login(
  page: Page,
  username = 'standard_user',
  password = 'secret_sauce',
) {
  await page.goto('/');
  await page.getByTestId('username').fill(username);
  await page.getByTestId('password').fill(password);
  await page.getByTestId('login-button').click();
}

export async function loginSuccessfully(page: Page) {
  await login(page);
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.getByTestId('title')).toHaveText('Products');
  await expect(page.getByTestId('inventory-item').first()).toBeVisible();
}
