import { defineConfig } from '@playwright/test';
import base from './playwright.config';

// Keep intentional failures and their reports separate from the normal suite.
export default defineConfig({
  ...base,
  testDir: './demo',
  outputDir: 'failure-results',
  reporter: [['list'], ['html', { outputFolder: 'failure-report', open: 'never' }]],
});
