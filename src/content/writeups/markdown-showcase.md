---
title: "Markdown Showcase"
category: "Showcase"
platform: "Template"
difficulty: "Beginner"
date: "2026-01-12"
tools: ["Markdown", "Mermaid", "KaTeX"]
tags: ["template", "markdown", "mermaid", "katex"]
excerpt: "Everything the article renderer supports: GFM, tables, code highlighting, Mermaid diagrams and KaTeX math."
---

# Markdown showcase

This article demonstrates every element the renderer handles. Raw HTML is
disabled on purpose, so only Markdown is rendered.

## Text and lists

Regular text, **bold**, *italic*, `inline code` and [a link](/about).

1. First ordered item
2. Second ordered item
3. Third ordered item

- A bullet
- Another bullet
  - A nested bullet

- [x] A completed task
- [ ] A pending task

## Table

| Tool      | Purpose             | Free |
| --------- | ------------------- | ---- |
| Next.js   | Web framework       | Yes  |
| Mermaid   | Diagrams            | Yes  |
| KaTeX     | Math rendering      | Yes  |

## Code blocks

```ts
interface SiteConfig {
  name: string;
  features: Record<string, boolean>;
}

export const siteConfig: SiteConfig = {
  name: "Dossier Portfolio",
  features: { blog: true, contact: true },
};
```

```bash
npm install
npm run dev
```

## Mermaid diagram

```mermaid
flowchart LR
  A[Clone the repository] --> B[Configure src/config]
  B --> C[Write content in src/content]
  C --> D[Deploy]
```

## Math with KaTeX

Inline math: $E = mc^2$.

Display math:

$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Blockquote

> A well-structured article is easier to read than a clever one.

## Headings create the table of contents

Every `##` and `###` heading is listed in the table of contents on the right
side of the page.
