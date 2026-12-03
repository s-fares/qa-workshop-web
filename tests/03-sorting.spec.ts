import { test, expect } from '@playwright/test';
import { loginSuccessfully } from '../helpers/login';

test('TC04 - Sort products by ascending price', async ({ page }) => {
  await loginSuccessfully(page);

  const priceElements = page.getByTestId('inventory-item-price');
  const readPrices = async () => (await priceElements.allTextContents())
    .map(text => Number(text.replace('$', '').trim()));

  const originalPrices = await readPrices();
  expect(originalPrices.length).toBeGreaterThan(1);
  expect(originalPrices.every(Number.isFinite)).toBe(true);
  const expectedPrices = [...originalPrices].sort((a, b) => a - b);

  // Verify ordering AND that the same products' prices are still present.
  await page.getByTestId('product-sort-container').selectOption('lohi');
  await expect.poll(readPrices).toEqual(expectedPrices);
});
