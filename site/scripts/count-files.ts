// Counts output files. Cloudflare allows 20,000 files per site; CI fails above 19,000 for headroom.
// Usage: node scripts/count-files.ts [outDir]   (default: out)
import { existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const FILE_LIMIT = 19_000;

export function countFiles(dir: string): number {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    total += entry.isDirectory() ? countFiles(join(dir, entry.name)) : 1;
  }
  return total;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const out = resolve(process.cwd(), process.argv[2] ?? 'out');
  if (!existsSync(out)) {
    console.error(`Missing ${out}. Run pnpm build first.`);
    process.exit(1);
  }
  const files = countFiles(out);
  const ok = files <= FILE_LIMIT;
  console.log(`${ok ? 'Files OK' : 'Files FAILED'}: ${files} files in out/ (limit ${FILE_LIMIT})`);
  process.exit(ok ? 0 : 1);
}
