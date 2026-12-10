// Server-only Markdown rendering with Fumadocs: GFM tables, heading ids and Shiki code blocks at build time.
import { createMarkdownRenderer } from 'fumadocs-core/content/md';
import { getTableOfContents } from 'fumadocs-core/content/toc';
import { rehypeCode } from 'fumadocs-core/mdx-plugins/rehype-code';
import { remarkGfm } from 'fumadocs-core/mdx-plugins/remark-gfm';
import { remarkHeading } from 'fumadocs-core/mdx-plugins/remark-heading';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { ComponentProps } from 'react';

const renderer = createMarkdownRenderer({
  remarkPlugins: [remarkGfm, remarkHeading],
  rehypePlugins: [rehypeCode],
});

type RendererComponents = ComponentProps<typeof renderer.MarkdownServer>['components'];

export function MarkdownContent({ markdown }: { readonly markdown: string }) {
  return (
    <renderer.MarkdownServer components={defaultMdxComponents as RendererComponents}>
      {markdown}
    </renderer.MarkdownServer>
  );
}

export function tocOf(markdown: string) {
  return getTableOfContents(markdown);
}
