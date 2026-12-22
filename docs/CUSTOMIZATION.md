# Customization guide

This guide walks through every customization point of the template, from your
identity to the blog engine.

## 1. Site identity

Edit `src/config/site.ts`:

```ts
export const siteConfig: SiteConfig = {
  name: "Your Site",              // sidebar brand, titles, RSS, e-mails
  tagline: "Portfolio & Blog",     // small line under the brand
  title: "Your Site - Portfolio & Blog",
  description: "A sentence about you.",
  url: resolveSiteUrl(),          // from NEXT_PUBLIC_SITE_URL
  lang: "en",                     // <html lang>
  author: {
    name: "Your Name",
    alias: "Your Alias",          // optional
    handle: "your-handle",        // optional
    email: "you@example.com",     // optional
    avatar: "/avatar.png",        // optional
    bio: "Your Biography",
  },
  seo: {
    keywords: ["portfolio", "blog"],
    locale: "en_US",
    twitterCard: "summary_large_image",
  },
  contact: { showForm: true },
  blog: { featuredTags: [] },
  features: { /* see section 3 */ },
};
```

Optional fields are simply omitted when you do not need them: no broken layout,
no empty link.

## 2. Avatar and favicon

- **Avatar**: drop an image in `public/` and set `author.avatar` to its path
  (`"/avatar.png"`). Without an avatar, a neutral monogram block is displayed.
- **Favicon / icon**: replace `src/app/icon.svg` with your own SVG (or add an
  `icon.png` / `favicon.ico` file following the Next.js metadata convention).

## 3. Feature flags

Every section can be disabled in `siteConfig.features`:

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

Disabling a feature removes its navigation entry, its sitemap URL and its home
page button, returns a 404 on its route, and disables the RSS endpoint when
`rss` is false. No code is deleted.

## 4. Navigation and social links

`src/config/navigation.ts`:

```ts
export const navigation: NavItem[] = [
  { label: "Home", href: "/", icon: "terminal" },
  { label: "About", href: "/about", icon: "user", feature: "about" },
  // ...
];
```

Order controls the sidebar order and the displayed index (`01`, `02`, ...).
Available icon keys are listed in `src/types/content.ts` (`IconName`).

`src/config/social.ts`:

```ts
export const socialLinks: SocialLink[] = [
  { name: "GitHub", href: "https://github.com/your-username", value: "github.com/your-username", icon: "github" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/your-profile", icon: "linkedin" },
];
```

The list is empty by default: the sidebar hides the block when nothing is set.
Brand icons available: `github`, `linkedin`, `discord`. Any other `IconName`
works too.

## 5. Page content

Each page reads from a typed file in `src/content/`. Empty arrays render an
empty state, so a section you have not filled yet never looks broken.

### Home - `src/content/home.ts`

- `caseLabel`, `headline` (typewriter), `bio`
- `terminalLines`: the lines typed in the live terminal card
- `evidenceMeta`: metadata under the portrait
- `dossierFields`: extra fields in the information sheet

### About - `src/content/about.ts`

```ts
export const aboutData: AboutData = {
  biography: "Your Biography",
  focusAreas: [{ label: "Focus area", description: "What you do." }],
  education: [{ period: "2022 - 2026", title: "Your Degree", org: "Your School" }],
  experience: [{ period: "2025 - now", title: "Your Role", org: "Your Company" }],
  featuredProject: { title: "Your Project", stamp: "Project", description: "..." },
  certificationsNote: "A sentence about your certifications.",
};
```

### Projects - `src/content/projects.ts`

```ts
export const projects: Project[] = [
  {
    title: "Your Project",
    type: "Project type",
    icon: "folder",                 // optional, from IconName
    description: "What it does.",
    stack: ["TypeScript", "Next.js"],
    challenge: "The hard part.",     // optional
    solution: "How you solved it.",  // optional
    github: "https://github.com/your-username/your-project", // optional
    url: "https://your-project.example.com",                 // optional
  },
];
```

### Skills - `src/content/skills.ts`

```ts
export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: "code",
    color: "border-emerald-500/20 hover:border-emerald-500/40",
    skills: ["TypeScript", "Python"],
  },
];
```

### Uses - `src/content/uses.ts`

```ts
export const toolGroups: ToolGroup[] = [
  {
    title: "Development",
    icon: "code",
    tools: [{ name: "VS Code", note: "editor" }],
  },
];
export const usesLastUpdated = "January 2026";
```

### Now - `src/content/now.ts`

```ts
export const nowItems: NowItem[] = [
  {
    title: "Learning",
    icon: "graduation",
    paragraphs: ["What you are learning."],
    tags: ["TypeScript"],
    link: { label: "Read more", href: "https://example.com" },
  },
];
export const nowLastUpdated = "January 2026";
```

### Competitions - `src/content/competitions.ts`

```ts
export const competitionResults: CompetitionResult[] = [
  {
    event: "Example CTF",
    edition: "2026 edition",
    team: "Your Team",
    rank: "10th",
    status: "Ranked",
    date: "2026",
    note: "Short note.",
  },
];
```

`competitionUpcoming` lists announced events before their results.

### Resume - `src/content/cv.ts`

Sections: `headerStamps`, `experience`, `education`, `certifications`,
`skillGroups`, `projectLinks` and the optional `ctfStats` / `ctfCategories`.
Every block has a commented example in the file.

### Certifications - `src/content/certifications.ts`

```ts
export const certifications: Certification[] = [
  {
    code: "CERT",
    full: "Certification full name",
    issuer: "Issuing organization",
    date: "January 2026",
    summary: "What it covers.",
    skills: ["Skill one"],
    verifyUrl: "https://example.com/verify",   // optional
    image: "/certifications/cert.png",         // optional, in public/
    pdf: "/certifications/cert.pdf",           // optional, in public/
  },
];
```

Put evidence files in `public/certifications/`.

## 6. Blog engine

- Articles: `src/content/writeups/*.md` (see the frontmatter in the README).
- Featured tags in the blog navigation: `siteConfig.blog.featuredTags`:

  ```ts
  featuredTags: [{ slug: "template", label: "Template" }],
  ```

- Statuses accepted in the frontmatter: `Solved`, `Needs verification`,
  `Partial`, `Unresolved` (default `Solved`).
- The renderer supports GFM, tables, task lists, Shiki code highlighting,
  Mermaid diagrams and KaTeX math. Raw HTML is disabled on purpose.

## 7. Theme

All colors are CSS variables in `src/app/globals.css`, defined twice (dark in
`:root`, light in `.light`):

```css
:root {
  --background: #05070F;
  --foreground: #E8EDF8;
  --card: #0A101F;
  --primary: #3563EE;
  --accent: #7A9BFF;
  /* ... */
}
```

Keep the variable names and change the values. The WebGL terrain reads
`--accent` at runtime.

## 8. Fonts

Fonts are declared in `src/app/layout.tsx` with `next/font/google`:

```ts
const inter = Inter({ variable: "--font-sans", subsets: ["latin"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });
const newsreader = Newsreader({ variable: "--font-serif", subsets: ["latin"] });
```

Swap them for any font available in `next/font/google`, or for a local font
with `next/font/local`. Keep the three CSS variable names (`--font-sans`,
`--font-mono`, `--font-serif`) used by `globals.css`.

## 9. Contact form

1. Copy `.env.example` to `.env.local`.
2. Fill `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and
   `CONTACT_TO_EMAIL`.
3. Optionally set `siteConfig.contact.toEmail` or disable the form with
   `contact.showForm: false`.

Gmail example: `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`,
`SMTP_SECURE=true`, with an app password as `SMTP_PASS`.

## 10. Verification checklist

After customizing:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

All four must pass before deploying.
