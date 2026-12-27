import { readFileSync } from 'node:fs';

/** The catalog the site is built from: the source of every expected value. */
export const catalog = JSON.parse(readFileSync(`${__dirname}/../../../data/fixtures/catalog-2026-12-24.json`, 'utf8'));
