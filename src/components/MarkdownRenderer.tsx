import WriteupContent from "@/components/WriteupContent";
import { renderWriteupMarkdown } from "@/lib/writeups";

interface MarkdownRendererProps {
  content: string;
}

/**
 * Reusable Markdown renderer for every article (existing and future).
 * Conversion (GFM, Shiki, KaTeX, anchors, XSS sanitizing) is handled by
 * `renderWriteupMarkdown`; interactivity (copy buttons, lightbox, Mermaid)
 * is handled by `WriteupContent`.
 */
export default async function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const html = await renderWriteupMarkdown(content);
  return <WriteupContent html={html} />;
}
