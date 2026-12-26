import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
export const dist = path.join(root, 'dist');
export const appDir = path.join(root, 'frontend/src');

/** Every file under `dir`, relative with forward slashes; empty when the folder is absent. */
export function files(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return (readdirSync(dir, { recursive: true }) as string[])
    .filter((file) => statSync(path.join(dir, file)).isFile())
    .map((file) => file.replaceAll('\\', '/'));
}

export const read = (file: string): string => readFileSync(file, 'utf8');
export { existsSync, path };
