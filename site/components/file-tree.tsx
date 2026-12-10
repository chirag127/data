import { File, Files, Folder } from 'fumadocs-ui/components/files';
import type { FileTreeEntry } from '@/lib/types';

function Entry({ entry }: { readonly entry: FileTreeEntry }) {
  if (!entry.isDir) return <File name={entry.name} />;
  return (
    <Folder name={`${entry.name}/`} defaultOpen={false}>
      {(entry.children ?? []).map((child) => (
        <Entry key={child.name} entry={child} />
      ))}
      {entry.truncated && (entry.children ?? []).length === 0 ? <File name="..." /> : null}
    </Folder>
  );
}

export function FileTree({ entries }: { readonly entries: readonly FileTreeEntry[] }) {
  return (
    <Files>
      {entries.map((entry) => (
        <Entry key={entry.name} entry={entry} />
      ))}
    </Files>
  );
}
