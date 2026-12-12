# ADR-002: Publishing and CI/CD Strategy

- **Status:** Accepted
- **Date:** 2026-12-12
- **Scope:** Public portfolio delivery and repository automation

## Context

Recruiters need to see the report and the technical evidence without an
account or a local installation, and every change must be validated
automatically.

## Decision

- A static site on GitHub Pages is the public entry point.
- The live report is embedded with Power BI **Publish to web**. The URL is kept
  in the `PBI_EMBED_URL` repository variable. Without it, the site shows
  screenshots and videos.
- The report is published manually from Power BI Desktop.
- Changes flow `feature/*` to `develop` to `main`. Only `main` deploys.
- `ci-gate` is the single required status check.
- SQL, Power BI and site validation are reusable workflows, so that other
  portfolio repositories can call them.

## Alternatives rejected

| Option | Reason |
|---|---|
| Secure embed | Viewers must sign in |
| Power BI Embedded | Needs paid capacity and a backend |
| Power Pages | Developer sites cannot be public; anonymous production access is paid |
| Automated report deployment | Needs a service principal and tenant settings that are not available |

## Consequences

- Publish to web makes the report public. Only sample or synthetic data may be
  published.
- Publish to web does not support row-level security, R or Python visuals,
  DirectQuery or report-level measures. Demonstrate row-level security with
  video instead.
- Creating a new embed code requires approval in the tenant settings, so it may
  be unavailable for the account used.
