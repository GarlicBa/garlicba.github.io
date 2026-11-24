import { cpSync, mkdtempSync, renameSync, rmSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = join(root, 'dist');
const publicFiles = [
  'index.html', 'about.html', 'about', 'robots.txt', 'sitemap.xml',
  'assets', 'collections', 'images',
];

// Finish copying before replacing the previous successful build.
const staging = mkdtempSync(join(root, '.homepage-build-'));
try {
  for (const entry of publicFiles) {
    cpSync(join(root, entry), join(staging, entry), {
      recursive: true,
      filter: (path) => !basename(path).startsWith('.') && !path.endsWith('.scss'),
    });
  }
  cpSync(join(root, '.nojekyll'), join(staging, '.nojekyll'));
  rmSync(output, { recursive: true, force: true });
  renameSync(staging, output);
  console.log('Built dist/index.html');
} finally {
  rmSync(staging, { recursive: true, force: true });
}
