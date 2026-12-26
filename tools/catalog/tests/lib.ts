import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
export const sourceFile = path.join(root, 'data/catalog.source.json');
export const schemaFile = path.join(root, 'data/catalog.schema.json');

export const source = () => JSON.parse(readFileSync(sourceFile, 'utf8'));
export const offer = (catalog: any, id: string) => catalog.offers.find((o: any) => o.id === id);
export const store = (catalog: any, id: string) => catalog.stores.find((s: any) => s.id === id);

/** A temporary copy of the source file with one edit applied. */
export function variant(edit: (catalog: any) => void): string {
  const catalog = source();
  edit(catalog);
  const file = path.join(mkdtempSync(path.join(tmpdir(), 'filet-catalog-')), 'catalog.source.json');
  writeFileSync(file, JSON.stringify(catalog));
  return file;
}

export function run(script: string, args: string[] = [], nodeArgs: string[] = []) {
  const result = spawnSync(process.execPath, [...nodeArgs, path.join(root, 'tools/catalog', script), ...args], { encoding: 'utf8' });
  return { code: result.status, output: `${result.stdout}${result.stderr}` };
}

export const validate = (file: string, ...args: string[]) => run('validate.ts', ['--source', file, ...args]);
