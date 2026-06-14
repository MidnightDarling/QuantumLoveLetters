// Renders pre-built (markdown-it + shiki) HTML from the archive.
// Safe to inject: the source is our own repo-committed markdown, and the
// pipeline runs markdown-it with `html: false`, so any raw HTML/script in the
// source is ESCAPED — the only markup here is markdown-it/shiki's own output.
// No untrusted-input path exists, so DOMPurify would be inert overhead.
export default function Prose({ html, className = "" }: { html: string; className?: string }) {
  return <div className={`prose-garden ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
