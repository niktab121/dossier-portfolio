# Deployment guide

The template builds to a standard Next.js application. Any host that can run
`npm run build` and `npm start` works; Vercel is the simplest option.

## Vercel

1. Push your customized repository to GitHub.
2. In Vercel, choose **Add New Project** and import the repository.
3. Framework preset: **Next.js** (detected automatically).
4. Add the environment variables (see below).
5. Deploy.

`NEXT_PUBLIC_SITE_URL` is optional on Vercel: the production URL is detected
through `VERCEL_PROJECT_PRODUCTION_URL`. Set it explicitly once you use a
custom domain.

## Any Node host

Requirements: Node.js 22.6+.

```bash
npm ci
npm run build
npm start          # serves on PORT, default 3000
```

Keep `.env.local` (or real environment variables) on the server, never in Git.
Put a reverse proxy (Nginx, Caddy) in front for TLS.

## Environment variables

| Variable               | Required | Purpose                                  |
| ---------------------- | -------- | ---------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | No       | Canonical URL for metadata and sitemap    |
| `SMTP_HOST`            | For the contact form | SMTP server                  |
| `SMTP_PORT`            | No       | SMTP port (default 465)                   |
| `SMTP_SECURE`          | No       | `true` for implicit TLS                  |
| `SMTP_USER`            | For the contact form | SMTP login                   |
| `SMTP_PASS`            | For the contact form | SMTP password / app password |
| `SMTP_FROM`            | No       | Sender address (defaults to `SMTP_USER`)  |
| `CONTACT_TO_EMAIL`     | For the contact form | Recipient of the messages    |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | No | Shared rate-limit store |

Without SMTP settings the contact form answers with a configuration error; the
rest of the site works normally.

## Static export

This template relies on server features (contact API route, dynamic metadata,
RSS route), so `output: "export"` is not supported as-is. If you need a fully
static site, remove the contact API and generate the feed at build time.

## Post-deployment checklist

- Open every page of the navigation.
- Check the light/dark toggle.
- Submit the contact form once (if SMTP is configured).
- Open `/rss.xml`, `/sitemap.xml` and `/robots.txt`.
- Share the home URL in a chat app and check the Open Graph card.
