import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createServer, repoRoot } from '../../server.mjs';

/**
 * Start the real Issues Viewer server against an isolated temporary workspace
 * whose tools/issues-viewer points directly to the repository's live viewer code.
 *
 * @param {{ docs?: Record<string, string>, createIssuesDir?: boolean }} [options]
 */
export async function startFixtureServer({ docs = {}, createIssuesDir = true } = {}) {
  const tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'filet-issues-viewer-'));
  await fs.mkdir(path.join(tmpRoot, 'tools'), { recursive: true });
  await fs.symlink(
    path.join(repoRoot, 'tools', 'issues-viewer'),
    path.join(tmpRoot, 'tools', 'issues-viewer'),
    'junction', // Windows needs no elevation for junctions; POSIX ignores the type.
  );
  if (createIssuesDir) {
    await fs.mkdir(path.join(tmpRoot, 'docs', 'issues'), { recursive: true });
  } else {
    await fs.mkdir(path.join(tmpRoot, 'docs'), { recursive: true });
  }

  for (const [relPath, content] of Object.entries(docs)) {
    const fullPath = path.join(tmpRoot, relPath);
    await fs.mkdir(path.dirname(fullPath), { recursive: true });
    await fs.writeFile(fullPath, content, 'utf8');
  }

  const server = createServer(tmpRoot);
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });

  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  return {
    rootDir: tmpRoot,
    baseUrl,
    async writeDoc(relPath, content) {
      const fullPath = path.join(tmpRoot, relPath);
      await fs.mkdir(path.dirname(fullPath), { recursive: true });
      await fs.writeFile(fullPath, content, 'utf8');
    },
    async removeDoc(relPath) {
      await fs.rm(path.join(tmpRoot, relPath), { force: true });
    },
    async close() {
      const closed = new Promise((resolve) => server.close(() => resolve()));
      server.closeAllConnections?.();
      await closed;
      await fs.rm(tmpRoot, { recursive: true, force: true });
    },
  };
}

/**
 * Start the real Issues Viewer server directly against the actual repository checkout.
 */
export async function startRepoServer() {
  const server = createServer(repoRoot);
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const { port } = server.address();
  return {
    rootDir: repoRoot,
    baseUrl: `http://127.0.0.1:${port}`,
    async close() {
      const closed = new Promise((resolve) => server.close(() => resolve()));
      server.closeAllConnections?.();
      await closed;
    },
  };
}
