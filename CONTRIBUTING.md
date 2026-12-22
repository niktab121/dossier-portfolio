# Contributing

Thanks for considering a contribution to Dossier Portfolio.

## Getting started

```bash
npm install
npm run dev
```

## Before opening a pull request

Run the full check suite and make sure everything passes:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Guidelines

- Keep the template generic: no personal data, no real names, no invented
  careers. New demo content must be clearly fictional or technical.
- Content lives in `src/content/`, settings in `src/config/`. Do not hardcode
  site identity inside components.
- Keep the design tokens in `src/app/globals.css`; do not rename the CSS
  variables used by the components.
- Every new section must be disableable through a feature flag.
- Write comments and documentation in English.
- Add or update a test when you change the Markdown engine, the contact
  validation, the rate limiter or the security headers.

## Commit messages

Use conventional commits: `feat:`, `fix:`, `docs:`, `test:`, `refactor:`,
`chore:`.

## Reporting bugs

Open an issue with: the page concerned, the expected behavior, the actual
behavior and your Node version.

## Security issues

Do not open a public issue for a vulnerability: read [SECURITY.md](../SECURITY.md).
