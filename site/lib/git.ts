import { spawnSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { basename, dirname, relative, resolve } from 'node:path';

const toplevels = new Map<string, string | undefined>();

function runGit(cwd: string, args: readonly string[]): string | undefined {
  if (!existsSync(cwd)) return undefined;
  const result = spawnSync('git', args, {
    cwd,
    encoding: 'utf8',
    timeout: 60_000,
    maxBuffer: 64 * 1024 * 1024,
    windowsHide: true,
  });
  if (result.error || result.status !== 0) return undefined;
  return result.stdout;
}

export function samePath(a: string | undefined, b: string | undefined): boolean {
  if (a === undefined || b === undefined) return false;
  const left = resolve(a);
  const right = resolve(b);
  return process.platform === 'win32' ? left.toLowerCase() === right.toLowerCase() : left === right;
}

export function gitToplevel(dir: string): string | undefined {
  const key = resolve(dir);
  if (!toplevels.has(key)) {
    const out = runGit(key, ['rev-parse', '--show-toplevel'])?.trim();
    toplevels.set(key, out ? resolve(out) : undefined);
  }
  return toplevels.get(key);
}

export function isRepoRoot(dir: string): boolean {
  return samePath(gitToplevel(dir), dir);
}

export function headCommit(dir: string): string | undefined {
  const out = runGit(resolve(dir), ['rev-parse', 'HEAD'])?.trim();
  return out && /^[0-9a-f]{40}$/.test(out) ? out : undefined;
}

export function lastCommitDate(filePath: string): string | undefined {
  if (!existsSync(filePath)) return undefined;
  const isDir = statSync(filePath).isDirectory();
  const cwd = isDir ? filePath : dirname(filePath);
  const out = runGit(cwd, ['log', '-1', '--format=%cs', '--', isDir ? '.' : basename(filePath)])?.trim();
  return out && /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : undefined;
}

export interface GitTag {
  readonly name: string;
  readonly date: string;
}

export function gitTags(dir: string): GitTag[] {
  const out = runGit(dir, ['tag', '--sort=-creatordate', '--format=%(refname:short)%09%(creatordate:short)']);
  if (!out) return [];
  return out
    .split(/\r?\n/)
    .map((line) => line.split('\t'))
    .filter(
      (parts): parts is [string, string] =>
        parts.length === 2 && parts[0] !== '' && /^\d{4}-/.test(parts[1] ?? ''),
    )
    .map(([name, date]) => ({ name, date }));
}

export function trackedFiles(dir: string): string[] {
  const out = runGit(dir, ['ls-files', '-z']);
  if (!out) return [];
  return out.split('\0').filter((name) => name !== '');
}

export function repoRelative(file: string): { top: string; path: string } | undefined {
  if (!existsSync(file)) return undefined;
  const top = gitToplevel(statSync(file).isDirectory() ? file : dirname(file));
  if (!top) return undefined;
  const rel = relative(top, resolve(file)).replaceAll('\\', '/');
  if (rel.startsWith('..')) return undefined;
  return { top, path: rel };
}
