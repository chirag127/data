// After `next build`: flatten RSC segment files for a static host, build the Pagefind search index,
// and fail when the output has more files than the host allows.
import { existsSync, readdirSync, renameSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import * as pagefind from 'pagefind';
import { countFiles, FILE_LIMIT } from './count-files.ts';

const out = resolve(process.cwd(), 'out');
if (!existsSync(out)) {
  console.error('Missing out/. Run next build first.');
  process.exit(1);
}

// Next.js 16 static export writes RSC segment prefetch files as nested folders
// (data/__next.data/__PAGE__.txt), but the client router requests flat dotted names
// (data/__next.data.__PAGE__.txt). A static host has no rewrite, so flatten them here.
function flattenSegments(dir: string): number {
  let moved = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('__next.')) {
      const walk = (current: string, prefix: string): void => {
        for (const child of readdirSync(current, { withFileTypes: true })) {
          const childPath = join(current, child.name);
          const name = `${prefix}.${child.name}`;
          if (child.isDirectory()) walk(childPath, name);
          else {
            renameSync(childPath, join(dir, name));
            moved += 1;
          }
        }
      };
      walk(full, entry.name);
      rmSync(full, { recursive: true, force: true });
    } else if (entry.name !== '_next' && entry.name !== 'pagefind') {
      moved += flattenSegments(full);
    }
  }
  return moved;
}

const flattened = flattenSegments(out);
console.log(`postbuild: flattened ${flattened} RSC segment files.`);

const { index, errors } = await pagefind.createIndex({});
if (!index || errors.length > 0) {
  console.error(`Pagefind failed: ${errors.join('; ')}`);
  process.exit(1);
}
const added = await index.addDirectory({ path: out });
if (added.errors.length > 0) {
  console.error(`Pagefind indexing failed: ${added.errors.join('; ')}`);
  process.exit(1);
}
const written = await index.writeFiles({ outputPath: join(out, 'pagefind') });
if (written.errors.length > 0) {
  console.error(`Pagefind write failed: ${written.errors.join('; ')}`);
  process.exit(1);
}
await pagefind.close();
console.log(`postbuild: Pagefind indexed ${added.page_count} pages into out/pagefind.`);

const files = countFiles(out);
if (files > FILE_LIMIT) {
  console.error(`postbuild: ${files} output files, above the limit of ${FILE_LIMIT}.`);
  process.exit(1);
}
console.log(`postbuild: ${files} output files (limit ${FILE_LIMIT}).`);
