---
title: "Customize Your Site"
category: "Guide"
platform: "Template"
difficulty: "Beginner"
date: "2026-01-20"
tools: ["Next.js", "Tailwind CSS"]
tags: ["template", "configuration", "theme"]
excerpt: "The essential files to edit: site identity, navigation, social links, feature flags, theme tokens and page content."
---

# Customize your site

The template is designed to be edited without touching a component. This
article lists the files that matter.

## 1. Site identity

Edit `src/config/site.ts`:

```ts
export const siteConfig: SiteConfig = {
  name: "Your Site",
  tagline: "Portfolio & Blog",
  description: "A sentence about you.",
  author: { name: "Your Name", bio: "Your Biography" },
  // ...
};
```

Every page title, the Open Graph image, the RSS feed and the footer read from
this file.

## 2. Navigation and social links

- `src/config/navigation.ts`: sidebar entries.
- `src/config/social.ts`: GitHub, LinkedIn, Discord or any icon from the
  registry.

Both are plain arrays: add an entry, remove one, or leave them empty.

## 3. Feature flags

Any section can be switched off from `siteConfig.features`:

```ts
features: {
  about: true,
  skills: true,
  projects: true,
  blog: true,
  competitions: true,
  uses: true,
  now: true,
  cv: true,
  certifications: true,
  contact: true,
  rss: true,
  terrainBackground: true,
},
```

A disabled section disappears from the sidebar, the sitemap and the home page
call-to-actions, and its route returns a 404.

## 4. Theme

Colors live in `src/app/globals.css` as CSS variables, once for the dark theme
and once for the light theme:

```css
:root {
  --background: #05070F;
  --foreground: #E8EDF8;
  --primary: #3563EE;
  /* ... */
}
```

Change the values, keep the variable names.

## 5. Page content

Each page reads from its own file:

| Page            | File                             |
| --------------- | -------------------------------- |
| Home            | `src/content/home.ts`            |
| About           | `src/content/about.ts`           |
| Projects        | `src/content/projects.ts`        |
| Skills          | `src/content/skills.ts`          |
| Uses            | `src/content/uses.ts`            |
| Now             | `src/content/now.ts`             |
| Competitions    | `src/content/competitions.ts`    |
| Resume          | `src/content/cv.ts`              |
| Certifications  | `src/content/certifications.ts`  |
| Blog            | `src/content/writeups/*.md`      |

## 6. Contact form

Copy `.env.example` to `.env.local` and fill in your SMTP settings. Without
them the form answers with a clear configuration error instead of failing
silently.
