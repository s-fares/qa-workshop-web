import { test, expect } from '@playwright/test';
import { login } from '../helpers/login';

// Intentionally wrong expectation: a locked-out account cannot log in.
// The application behaves correctly; this test is incorrect.
test('DEMO - Intentionally incorrect login expectation', async ({ page }) => {
  await login(page, 'locked_out_user');
  await expect(page.getByTestId('error')).toContainText('locked out');
  await expect(page).toHaveURL(/\/inventory\.html$/);
});
