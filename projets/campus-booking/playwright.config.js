import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  globalSetup: './tests/e2e/server.js',
  workers: 1,
  use: {
    baseURL: 'http://127.0.0.1:3110',
    trace: 'retain-on-failure'
  }
});
