import { defineConfig, devices } from '@playwright/test';

const port = 4322;

// The held catalog goes through the same build as the published one, so its records come in the same order.
const HELD = '../test-results/held-catalog';
const hold = `node ../tools/catalog/build.ts --source ../data/fixtures/catalog-2026-12-24.json --out ${HELD} && `;

const server = (at: number, before: string, options: string) => ({
  command: `${before}node ../tools/build/serve.ts --port ${at}${options}`,
  port: at,
  reuseExistingServer: false,
  // Wait on the port: before the first build every path is a 404.
  timeout: 30_000,
});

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
  // 4322 serves the frozen 2026-12-24 catalog, so journeys keep one known market; 4323 serves the published one.
  webServer: [
    server(port, hold, ` --catalog ${HELD}`),
    server(port + 1, '', ''),
  ],
});
