# Changelog

This site's own changes. Template releases are listed in the template's
changelog; `frugal.json` records which one this site is on.

## 2026-11-29 — Portfolio and résumé repositioned for IT support roles

- The home page opens with a headline (IT Support Professional & Automation
  Developer), the current role, a résumé download and email, then four
  evidence cards that link to their proof.
- Projects are ordered by relevance to support, systems and automation roles.
  Five featured projects carry a case study (problem, context, contribution,
  approach, outcome, evidence) in a fold-out; the rest are a compact list.
- New About and Skills sections; experience is bulleted and labelled as
  employment, internship or capstone. The in-page index now actually stays on
  screen, and the nav has a Résumé item.
- The pointer-following hero cursor is gone; the name's one-time load
  animation stays.
- Résumé: headline, plain-text links (LinkedIn included), grouped skills,
  one-line achievement bullets, conventional section order. Still one A4 page.
- Skills live in one place (`content.ts`) shared by the site's Person schema.

## 2026-11-28 — Blog posts as files, and an import script

- 20 posts live in `content/blog/` as Markdown, each with a `date:` line.
- `npm run import-posts -- --email <author> --remote` uploads them to R2 and
  writes their rows to D1, dated from that line. Re-running updates in place.

## 2026-11-18 — Rebuilt on the Frugal template (0.3.0)

The React single-page app is replaced by the template's server-rendered
Worker. Same domain, database, KV namespace and R2 bucket.

- Pages: blog home, posts, about, IT service desk, grade calculator, editor,
  sign-in and profile. Dropped (unlinked): `/home`, `/navigation`, `/tradie`,
  `/resume-builder`.
- Blog posts render on the server; the editor has a live preview.
- The GitHub proxy now fetches only the help desk repo's commit stats, instead
  of any path under `/api/github/*`.
- Auth, sessions, roles and passkeys are the template's. Existing accounts,
  passwords and passkeys keep working; everyone signs in once more.
- Migrations are committed (`drizzle/0000_baseline.sql`) and written to apply
  safely over the existing database.
- Deploys move from GitHub Actions to Cloudflare's Git integration.
