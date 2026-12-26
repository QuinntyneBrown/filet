// Scans the repository (tracked and new files) and the build output for secrets and private email addresses.
// `--dir <folder>` scans one folder instead.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const rules: [string, RegExp][] = [
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['AWS access key', /\bAKIA[0-9A-Z]{16}\b/],
  ['GitHub token', /\b(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})/],
  ['API key', /\b(sk-[A-Za-z0-9_-]{32,}|AIza[0-9A-Za-z_-]{35})/],
  ['Slack token', /\bxox[abprs]-[A-Za-z0-9-]{10,}/],
  ['password', /\b(password|passwd|pwd)\s*[:=]\s*["'][^"'\s]{6,}["']/i],
  // Addresses at consumer mail providers belong to people; a shop's published address does not.
  ['private email address', /\b[A-Za-z0-9._%+-]+@(gmail|googlemail|outlook|hotmail|live|yahoo|icloud|proton|protonmail)\.[a-z.]{2,}\b/i],
];

const walk = (folder: string): string[] =>
  existsSync(folder)
    ? (readdirSync(folder, { recursive: true }) as string[]).map((f) => path.join(folder, f)).filter((f) => statSync(f).isFile())
    : [];

function targets(): string[] {
  const flag = process.argv.indexOf('--dir');
  if (flag > 0) return walk(path.resolve(process.argv[flag + 1]));
  const tracked = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return [...tracked.split('\0').filter(Boolean).map((f) => path.join(root, f)), ...walk(path.join(root, 'dist'))];
}

const findings: string[] = [];
const scanned = targets().filter((file) => existsSync(file) && !/\.(png|jpe?g|gif|webp|ico|woff2?|pdf|webm|mp4|zip)$/i.test(file));
for (const file of scanned) {
  const text = readFileSync(file, 'utf8');
  for (const [name, pattern] of rules) {
    if (pattern.test(text)) findings.push(`${path.relative(root, file).replaceAll('\\', '/')}: ${name}`);
  }
}
if (findings.length) {
  console.error(findings.join('\n'));
  process.exit(1);
}
console.log(`No secrets or private email addresses in ${scanned.length} files.`);
