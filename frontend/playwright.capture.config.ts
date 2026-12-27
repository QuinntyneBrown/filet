import { defineConfig } from '@playwright/test';
import base from './playwright.config';

// Takes the review renders of the production build and the mocks. Not a test suite: run it by hand after `npm run build`.
export default defineConfig({ ...base, testDir: './e2e/review', testMatch: /.*\.capture\.ts$/, timeout: 120_000, outputDir: '../test-results/capture' });
