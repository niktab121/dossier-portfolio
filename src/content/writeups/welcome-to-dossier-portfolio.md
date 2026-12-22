---
title: "Welcome to Dossier Portfolio"
category: "Guide"
platform: "Template"
difficulty: "Beginner"
date: "2026-01-05"
tools: ["Next.js", "Markdown"]
tags: ["template", "getting-started"]
excerpt: "A quick tour of the template: where content lives, how pages are generated and what to edit first."
---

# Welcome to the template

This is a demo article. It exists so you can see how the blog engine renders
Markdown, and it disappears the moment you replace it with your own writing.

## Where content lives

Everything editable is in two folders:

| Folder          | What it holds                                     |
| --------------- | ------------------------------------------------- |
| `src/config/`   | Site identity, navigation, social links, features  |
| `src/content/`  | Page content and blog articles                    |

## Adding an article

Drop a Markdown file in `src/content/writeups/` with this frontmatter:

```yaml
---
title: "Your article title"
category: "Guide"
platform: "Blog"
difficulty: "Beginner"
date: "2026-01-05"
tools: ["Markdown"]
tags: ["example"]
excerpt: "One sentence shown in the article list."
---
```

The article page, its table of contents, its tag pages, the archive entry, the
RSS item and the sitemap URL are all generated from that single file.

## What is generated automatically

- The article route: `/writeups/your-file-name`
- A tag page for every tag, category and platform
- The monthly archive
- The related articles list
- The RSS feed and the sitemap entry

> Tip: keep the frontmatter fields short. The excerpt is reused in the list,
> the RSS feed and the meta description.

## Next steps

Read [Markdown Showcase](/writeups/markdown-showcase) to see what the renderer
supports, then [Customize Your Site](/writeups/customize-your-site) to make the
template yours.
