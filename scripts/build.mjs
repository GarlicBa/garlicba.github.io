import { createHash } from 'node:crypto';
import { cpSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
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
  const stylesheet = 'assets/css/homepage.css';
  const version = createHash('sha256').update(readFileSync(join(staging, stylesheet))).digest('hex').slice(0, 12);
  const homepage = join(staging, 'index.html');
  const html = readFileSync(homepage, 'utf8');
  writeFileSync(homepage, html.replace(`href="${stylesheet}"`, `href="${stylesheet}?v=${version}"`));
  rmSync(output, { recursive: true, force: true });
  renameSync(staging, output);
  console.log('Built dist/index.html');
} finally {
  rmSync(staging, { recursive: true, force: true });
}
