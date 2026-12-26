import { readFileSync } from 'node:fs';

/** The catalog the site is built from: the source of every expected value. */
export const catalog = JSON.parse(readFileSync(`${__dirname}/../../../data/catalog.source.json`, 'utf8'));
