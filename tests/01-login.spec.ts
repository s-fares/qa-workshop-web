import { test, expect } from '@playwright/test';
import { login } from '../helpers/login';

// TC01: Write this one live, then introduce the shared login helper.
test('TC01 - Successful login', async ({ page }) => {
  // Arrange
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');

  // Act
  await page.getByTestId('login-button').click();

  // Assert: both navigation and visible page content matter.
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.getByTestId('title')).toHaveText('Products');
  await expect(page.getByTestId('inventory-item').first()).toBeVisible();
});

// TC02: A negative test passes when invalid input is correctly rejected.
test('TC02 - Invalid login is rejected', async ({ page }) => {
  await login(page, 'standard_user', 'wrong_password');

  await expect(page.getByTestId('error')).toBeVisible();
  await expect(page.getByTestId('error'))
    .toContainText('Username and password do not match');
  await expect(page.getByTestId('login-button')).toBeVisible();
  await expect(page).toHaveURL(/www\.saucedemo\.com\/$/);
});
