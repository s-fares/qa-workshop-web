import { test, expect } from '@playwright/test';
import { loginSuccessfully } from '../helpers/login';

test('TC03 - Add and remove a product', async ({ page }) => {
  await loginSuccessfully(page);

  await test.step('Add backpack to cart', async () => {
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });

  await test.step('Verify and remove the product', async () => {
    await page.getByTestId('shopping-cart-link').click();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(page.getByTestId('title')).toHaveText('Your Cart');
    await expect(page.getByTestId('inventory-item-name'))
      .toHaveText(['Sauce Labs Backpack']);
    await page.getByTestId('remove-sauce-labs-backpack').click();
    await expect(page.getByTestId('inventory-item')).toHaveCount(0);
    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
  });
});
