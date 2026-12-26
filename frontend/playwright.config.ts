import { defineConfig, devices } from '@playwright/test';

const port = 4322;

// Runs against the production build in ../dist, served as a static host would serve it.
export default defineConfig({
  testDir: './e2e',
  testMatch: /.*\.(spec|perf)\.ts$/,
  fullyParallel: true,
  // Uncapped, the browsers starve each other and a held catalog response outlasts the app's own 10 s limit.
  workers: 4,
  forbidOnly: !!process.env['CI'],
  retries: 0,
  reporter: [['list']],
  outputDir: '../test-results/app',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: `http://127.0.0.1:${port}`,
    viewport: { width: 1280, height: 800 },
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `node ../tools/build/serve.ts --port ${port}`,
    port,
    reuseExistingServer: false,
    // Wait on the port: before the first build every path is a 404.
    timeout: 30_000,
  },
});
