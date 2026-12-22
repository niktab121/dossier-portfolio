# Dossier Portfolio

A configurable **Next.js portfolio and Markdown blog template** for developers,
with a dossier-inspired design: paper textures, rubber stamps, ruled lines and
an animated wireframe terrain.

Everything personal is a placeholder. Replace `Your Name`, `Your Biography` and
`Your Project` with your own content, and the whole site becomes yours without
touching a component.

## Features

- **Portfolio pages**: home, about, skills, projects, uses, now, resume,
  certifications and contact.
- **Markdown blog engine**: articles stored as `.md` files, rendered with
  sanitized HTML, Shiki syntax highlighting, Mermaid diagrams and KaTeX math.
- **Automatic blog surfaces**: tag pages, monthly archives, table of contents,
  related articles, RSS feed and sitemap.
- **Contact form**: SMTP delivery, honeypot, server-side validation and
  rate limiting (in-memory or shared Redis).
- **Security headers**: CSP, HSTS (production), COOP, `nosniff`,
  `frame-ancestors 'none'`, Permissions Policy.
- **Design system**: dark and light themes, CSS-variable color tokens,
  responsive layout, Framer Motion animations and reduced-motion support.
- **Feature flags**: switch off any section from one configuration file.
- **Tests**: `node:test` suites for the contact validation, rate limiter,
  security headers and the Markdown renderer.

## Tech stack

| Layer      | Choice                                      |
| ---------- | ------------------------------------------- |
| Framework  | Next.js 16 (App Router, React 19)            |
| Language   | TypeScript (strict)                         |
| Styling    | Tailwind CSS 4 + custom CSS tokens           |
| Animation  | Framer Motion, Three.js background          |
| Markdown   | unified / remark / rehype, Shiki, KaTeX, Mermaid |
| E-mail     | Nodemailer                                  |
| Tests      | Node test runner                            |

## Requirements

- Node.js **22.6 or newer** (the tests use `--experimental-strip-types`)
- npm 10+

## Installation

```bash
git clone https://github.com/your-username/dossier-portfolio.git
cd dossier-portfolio
npm install
cp .env.example .env.local   # optional for the contact form
npm run dev
```

The site runs on <http://localhost:3000>.

## Scripts

| Script              | Purpose                              |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Development server                   |
| `npm run build`     | Production build                     |
| `npm start`         | Serve the production build           |
| `npm run lint`      | ESLint                               |
| `npm run typecheck` | TypeScript check without emitting    |
| `npm test`          | Unit tests                           |

## Configuration

All global settings live in `src/config/`:

| File             | Contents                                              |
| ---------------- | ----------------------------------------------------- |
| `site.ts`        | Name, tagline, description, URL, author, SEO, contact, feature flags |
| `navigation.ts`  | Sidebar entries                                       |
| `social.ts`      | Social links (empty by default)                        |

Key `site.ts` fields:

```ts
author: {
  name: "Your Name",
  alias: "Your Alias",        // optional
  handle: "your-handle",      // optional
  email: "you@example.com",    // optional
  avatar: "/avatar.png",      // optional, a monogram is shown otherwise
  bio: "Your Biography",
},
```

### Feature flags

Disable any section from `siteConfig.features`:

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

A disabled section disappears from the navigation, the sitemap and the home
page buttons, and its route returns a 404.

## Content

Page content lives in `src/content/`:

| Page           | File                            |
| -------------- | ------------------------------- |
| Home           | `home.ts`                       |
| About          | `about.ts`                      |
| Projects       | `projects.ts`                   |
| Skills         | `skills.ts`                     |
| Uses           | `uses.ts`                       |
| Now            | `now.ts`                        |
| Competitions   | `competitions.ts`               |
| Resume         | `cv.ts`                         |
| Certifications | `certifications.ts`             |
| Blog           | `writeups/*.md`                 |

Every file is typed, documented and starts empty or with explicit
placeholders: the template never invents a career, an employer or a school.
See [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md) for the full guide.

### Writing an article

Create a Markdown file in `src/content/writeups/`:

```markdown
---
title: "My first article"
category: "Guide"
platform: "Blog"
difficulty: "Beginner"
date: "2026-01-05"
tools: ["Markdown"]
tags: ["example"]
excerpt: "One sentence shown in the list and the RSS feed."
---

Your content, in Markdown.
```

Required frontmatter: `title`, `category`, `platform`, `difficulty`, `date`
(ISO `YYYY-MM-DD`), `tools` (JSON array) and `excerpt`. Optional: `tags` (JSON
array) and `status` (`Solved`, `Needs verification`, `Partial`, `Unresolved`).

The article page, table of contents, tag pages, archive entry, RSS item,
related articles and sitemap URL are generated automatically.

## Environment variables

See [`.env.example`](.env.example). Only the contact form needs configuration:

| Variable             | Purpose                                         |
| -------------------- | ----------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (auto-detected on Vercel)        |
| `SMTP_HOST`          | SMTP server                                     |
| `SMTP_PORT`          | SMTP port (465 or 587)                           |
| `SMTP_SECURE`        | `true` for implicit TLS                         |
| `SMTP_USER`          | SMTP login                                      |
| `SMTP_PASS`          | SMTP password / app password                    |
| `SMTP_FROM`          | Optional sender address                         |
| `CONTACT_TO_EMAIL`   | Recipient of the form messages                  |

Optional shared rate-limit store: `UPSTASH_REDIS_REST_URL` +
`UPSTASH_REDIS_REST_TOKEN` (or the Vercel KV equivalents).

## Deployment

The template deploys as-is on Vercel, or on any Node host. Full instructions
in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Project structure

```
src/
├── app/          Routes, layout, API, RSS, sitemap, robots, OG image
├── components/   Sidebar, footer, cards, Markdown renderer, terrain
├── config/       Site, navigation and social configuration
├── content/      Page content and blog articles
├── lib/          Blog engine, mailer, rate limiting, security headers
└── types/        Shared content types
docs/             Customization and deployment guides
tests/            Node test suites
public/           Static assets
```

## Contributing

Contributions are welcome - see [CONTRIBUTING.md](CONTRIBUTING.md).

## Security

Please read [SECURITY.md](SECURITY.md) before reporting a vulnerability.

## License

[MIT](LICENSE).
