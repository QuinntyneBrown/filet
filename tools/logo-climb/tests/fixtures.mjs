import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

/** A minimal logo that passes every automated gate. `colour` identifies it in rendered pixels. */
export function lockupSvg({ colour = '#d40000', ink = '#111111', suffix = 'light', extra = '', head = null, mark = 'M10 48 L48 10 L86 48 L48 86 Z' } = {}) {
  const meta = head ?? `<title id="t-${suffix}">fixture</title><desc id="d-${suffix}">fixture mark</desc>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="96" viewBox="0 0 240 96" role="img" aria-labelledby="t-${suffix} d-${suffix}">
  ${meta}
  <path d="${mark}" fill="${colour}"/>
  <rect x="110" y="30" width="110" height="36" fill="${ink}"/>
  ${extra}
</svg>`;
}

export function monoSvg({ extra = '' } = {}) {
  return lockupSvg({ colour: 'currentColor', ink: 'currentColor', suffix: 'mono', extra });
}

export async function makeWorkspace() {
  const root = await mkdtemp(path.join(tmpdir(), 'logo-climb-'));
  return {
    root,
    async folder(name, files = {}, { colour = '#d40000' } = {}) {
      const dir = path.join(root, name);
      await mkdir(dir, { recursive: true });
      const all = {
        'logo-light.svg': lockupSvg({ colour }),
        'logo-dark.svg': lockupSvg({ colour, ink: '#eeeeee', suffix: 'dark' }),
        'logo-mono.svg': monoSvg(),
        'logo.json': JSON.stringify({ round: 1, markViewBox: '0 0 96 96' }),
        ...files,
      };
      for (const [file, content] of Object.entries(all)) {
        if (content !== null) await writeFile(path.join(dir, file), content, 'utf8');
      }
      return dir;
    },
    cleanup: () => rm(root, { recursive: true, force: true }),
  };
}
