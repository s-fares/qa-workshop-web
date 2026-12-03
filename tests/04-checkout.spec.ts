import { test, expect } from '@playwright/test';
import { loginSuccessfully } from '../helpers/login';

test('TC05 - Complete a purchase', async ({ page }) => {
  await loginSuccessfully(page);

  await test.step('Add product and review cart', async () => {
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await page.getByTestId('shopping-cart-link').click();

    // Wait for the destination page before checking shared locators.
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(page.getByTestId('title')).toHaveText('Your Cart');
    // Array assertion retries until exactly one matching item is present.
    await expect(page.getByTestId('inventory-item-name'))
      .toHaveText(['Sauce Labs Backpack']);
    await page.getByTestId('checkout').click();
  });

  await test.step('Enter customer details', async () => {
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(page.getByTestId('title')).toHaveText('Checkout: Your Information');
    await page.getByTestId('firstName').fill('John');
    await page.getByTestId('lastName').fill('Doe');
    await page.getByTestId('postalCode').fill('10000');
    await page.getByTestId('continue').click();
  });

  await test.step('Review order and confirm purchase', async () => {
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
    await expect(page.getByTestId('inventory-item-name'))
      .toHaveText(['Sauce Labs Backpack']);
    await page.getByTestId('finish').click();
    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(page.getByTestId('complete-header'))
      .toHaveText('Thank you for your order!');
  });
});
