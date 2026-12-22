# Security policy

## Supported versions

The template is maintained on the latest version of the `main` branch.

## Reporting a vulnerability

Please **do not** open a public issue for a security problem.

Use GitHub's private vulnerability reporting on the repository
(**Security** tab → **Report a vulnerability**), or contact the maintainer
through the address configured in `src/config/site.ts` of the deployment.

Include: a description, the affected page or file, reproduction steps and the
impact you think it has.

You can expect an acknowledgement within a few days, and a fix or a mitigation
plan in the following release.

## Scope

This is a template, not a hosted service. Typical in-scope issues:

- XSS through the Markdown renderer or the contact form
- Header injection or SSRF in the contact endpoint
- Rate-limit bypass with a real impact
- Secrets or personal data accidentally committed

Out of scope: issues that require a modified local copy, missing best
practices without a demonstrated impact, and vulnerabilities only present when
the security headers are disabled.
