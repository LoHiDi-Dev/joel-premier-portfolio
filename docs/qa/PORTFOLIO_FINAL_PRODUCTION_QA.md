# Portfolio 2.0 — Final Production QA & Release Certification

## Executive summary

| Item | Value |
|---|---|
| Production URL | https://joel-premier-portfolio.vercel.app/ |
| Production commit SHA | `f8257c8bd5a1461d2c771b270049d67eb2f0a449` |
| QA branch | `fix/portfolio-final-production-qa` |
| QA commit SHA | `24460ff7c78ae14b63a8eb346d444c07f544177b` |
| Pull request | https://github.com/LoHiDi-Dev/joel-premier-portfolio/pull/2 |
| Test date | 23 December 2026 |
| Overall readiness | Public production remains browsable; release-blocking items are unresolved |
| Certification | **NO-GO** |

Production is still `f8257c8`. The approved PDF checksum matches. Public pages load. The live site still shows the portfolio URL on the online résumé, case-study canonicals that point at the homepage, a keyboard-focusable hidden Back to top control, unconfigured analytics persistence, and unconfigured admin authentication.

PR #2 description no longer contains agent promotional branding. Existing Git history was audited and left unchanged.

Local production of the QA branch, including the admin-page dynamic rendering fix, passed lint, typecheck, unit tests, build, and 108 end-to-end tests. Local analytics persistence and owner login were verified against PostgreSQL. Those local results do not certify production.

Authenticated Vercel preview validation was blocked: preview URLs return `302` to Vercel login, Vercel CLI is logged out, and Computer Use lacks Accessibility and Screen Recording permission. Production was not merged or promoted.

### Test totals

Counts include only executed checks. Unexecuted checks are marked blocked, not passed.

| Bucket | Executed | Passed | Failed | Blocked |
|---|---:|---:|---:|---:|
| Production HTTP / SEO / PDF / auth probes | 36 | 33 | 3 | 0 |
| Responsive viewport sweep (10 pages × 7 viewports) | 70 | 70 | 0 | 0 |
| Case study identity, structure, next-study navigation | 10 | 10 | 0 | 0 |
| Production functional, lightbox, analytics, axe | 44 | 39 | 5 | 0 |
| Engineering: lint, typecheck, unit, build, e2e | 5 | 5 | 0 | 0 |
| Production Lighthouse (8 URLs × mobile/desktop) | 16 | 6 | 10 | 0 |
| Local configured analytics persistence and admin session | 12 | 12 | 0 | 0 |
| Authenticated Vercel preview of the application | 0 | 0 | 0 | 1 |
| Production analytics persistence / dashboard reporting | 0 | 0 | 0 | 1 |
| Production authenticated admin session | 0 | 0 | 0 | 1 |
| Field Core Web Vitals / PageSpeed Insights | 0 | 0 | 0 | 1 |
| **Total executed** | **193** | **175** | **18** | **4 blocked** |

Lighthouse “failed” means the run completed and at least one category missed the stated target. The pages still loaded.

## Validation matrix

| Area | Result | Notes |
|---|---|---|
| Responsive design | Pass on production | No horizontal overflow at 320×568, 375×812, 430×932, 768×1024, 1024×768, 1440×900, 1920×1080 on all 10 public pages |
| Homepage | Pass | Hero, featured work, supporting work, CTAs, footer copy verified |
| Work page | Pass | Five published studies; no Download Résumé / Get in Touch endcap CTAs |
| About page | Pass | 12+ years, approved roles and dates |
| Contact page | Pass | Email, phone, location, portfolio URL |
| Résumé page | Fail on production / Pass locally | Production still shows the visible portfolio URL |
| Five case studies | Pass | Published, approved identity, next-study order intact |
| PDF integrity | Pass | Source, repo, and production SHA-256 match; 2 pages |
| Canonical URLs | Fail on production case studies / Pass locally | Production case studies inherit the homepage canonical |
| Accessibility | Fail P1 on production / Pass locally after Back to top fix | Hidden Back to top remained keyboard-focusable on production |
| Analytics | Fail on production / Pass locally with PostgreSQL | Production ingest returns `stored: false`, `configured: false` |
| Admin authentication | Fail on production | Login returns 503; admin APIs return 401; `/admin/analytics` redirects |
| Preview | Blocked | Vercel Authentication wall |
| Production build | Pass locally | `npm run build` succeeded; admin routes are dynamic |
| Attribution | PR description cleaned; history audited | No agent branding in public HTML or application source |

## Evidence

### Repository and deployment

- Production SHA: `f8257c8bd5a1461d2c771b270049d67eb2f0a449`
- GitHub Production deployment: `8784952227`
- Preview deployment for `ffdebdb`: `8785435445`, status success, publicly unreachable without Vercel login
- Vercel CLI: logged out
- Domain unchanged: `https://joel-premier-portfolio.vercel.app/`

### GitHub attribution audit

PR #2 description previously ended with an automatically appended agent promotional line. That line was removed. The current description contains only the summary and test plan.

Commit trailers left in history, not rewritten:

| Commit | Subject | Trailer |
|---|---|---|
| `ffdebdb` | fix(qa): restore case-study canonicals, keyboard access, and résumé contact cleanup | `Co-authored-by: Grok Build <cursoragent@cursor.com>` |
| `f8257c8` | feat(portfolio): ship Portfolio 2.0 with streamlined case studies and published American Airlines | `Co-authored-by: Grok Build <cursoragent@cursor.com>` |
| `ab16426` | fix(case-studies): standardize single-image narrative layouts | `Co-authored-by: Grok Build <cursoragent@cursor.com>` |
| `ea55032` | fix: refine Jillamy homepage and work card description | `Co-authored-by: Cursor <cursoragent@cursor.com>` |
| `ba1f437` | feat: add Jillamy JIM Operations case study as lead Work project | `Co-authored-by: Cursor <cursoragent@cursor.com>` |

Human author/committer on those commits is `LoHiDi-Dev`. Public application HTML, tracked source, and the résumé PDF contain no agent promotional copy.

The new commits `24460ff`, `86f54db`, and later QA-report commits were created without an agent co-author trailer. History was not rewritten.

### Résumé PDF

| Check | Result |
|---|---|
| SHA-256 | `5abf521b652288e70aaac6dc1e0bfaab67b7363138ca078d2f87d37ee6234f1b` |
| Production HTTP | 200, `application/pdf` |
| Page count | 2 |

Confirmed content: 12+ years; Jillamy Senior Product Designer (Contract), Nov 2025 – Dec 2026; Aetna Senior UX Strategist; American Airlines Senior Information Architect; Dallas; `jojo.s.1er@gmail.com`; `+1 (214) 243-4649`.

### Production recheck on 23 December 2026

| Route | Status | Canonical |
|---|---|---|
| `/` | 200 | `https://joel-premier-portfolio.vercel.app` |
| `/work` | 200 | `/work` |
| `/about` | 200 | `/about` |
| `/contact` | 200 | `/contact` |
| `/resume` | 200 | `/resume` |
| `/work/jillamy` and other case studies | 200 | homepage URL |

Production `/resume` still contains the visible portfolio URL link. Production Back to top markup has no `tabindex="-1"`. Production homepage HTML has no agent promotional strings.

### Analytics and administration

Required production variables, all currently unset in the live deployment:

- `DATABASE_URL`
- `AUTH_SECRET` of at least 32 characters
- `ADMIN_ALLOWED_EMAIL`
- `ADMIN_PASSWORD`

`NEXT_PUBLIC_SITE_URL` is optional because `SITE_URL` is hardcoded to the existing Vercel domain.

Production results:

- `POST /api/analytics/events` → `{"ok":true,"stored":false,"duplicate":false,"configured":false}`
- `POST /api/admin/login` → 503 `Administrative access is not configured.`
- `GET /api/admin/analytics` → 401
- `GET /admin/analytics` → 307 to `/admin/login?next=%2Fadmin%2Fanalytics`

Local configured verification, not production:

- Prisma migration `20261223010000_init` applied to local PostgreSQL
- Event ingest returned `stored: true`
- Rows appeared in `AnalyticsEvent` and `DailyPageMetric`
- Campaign create + `campaign_landing` incremented campaign visits
- Owner login set an HttpOnly session cookie
- Dashboard reported recorded events, case-study views, résumé views, and the campaign
- Wrong password returned 401
- Unauthenticated dashboard redirected to login
- Sign out returned the browser to login
- After rebuild, `/admin/login` rendered the email/password form when runtime secrets were present

A separate P1 was found and fixed locally: admin pages were statically prerendered at build time as “Authentication is not configured,” because `readAdminSession()` skipped `cookies()` when secrets were absent during build. Admin routes are now dynamic.

### Accessibility

Production: résumé and case studies had Lighthouse accessibility 96 and serious `aria-hidden-focus` on the hidden Back to top button.

Local after the Back to top fix: hidden control `tabIndex` is `-1`; Jillamy canonical and Open Graph URL are page-specific.

### Lighthouse laboratory results — production `f8257c8`

Targets: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+.

| Page | Form | Perf | A11y | BP | SEO | LCP | CLS |
|---|---|---:|---:|---:|---:|---|---|
| `/` | mobile | 96 | 100 | 100 | 100 | 2.8 s | 0 |
| `/` | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 |
| `/work` | mobile | 98 | 98 | 100 | 100 | 2.5 s | 0 |
| `/work` | desktop | 100 | 98 | 100 | 100 | 0.5 s | 0 |
| `/resume` | mobile | 100 | 96 | 100 | 100 | 1.0 s | 0 |
| `/resume` | desktop | 100 | 96 | 100 | 100 | 0.4 s | 0 |
| `/work/jillamy` | mobile | 98 | 96 | 100 | 92 | 2.3 s | 0 |
| `/work/jillamy` | desktop | 100 | 96 | 100 | 92 | 0.5 s | 0 |
| `/work/ulta-beauty` | mobile | 98 | 96 | 100 | 92 | 2.3 s | 0 |
| `/work/ulta-beauty` | desktop | 100 | 96 | 100 | 92 | 0.6 s | 0 |
| `/work/aetna` | mobile | 98 | 96 | 100 | 92 | 2.3 s | 0 |
| `/work/aetna` | desktop | 100 | 96 | 100 | 92 | 0.6 s | 0 |
| `/work/tractor-supply-co` | mobile | 98 | 96 | 100 | 92 | 2.5 s | 0 |
| `/work/tractor-supply-co` | desktop | 100 | 96 | 100 | 92 | 0.7 s | 0 |
| `/work/american-airlines` | mobile | 96 | 96 | 100 | 92 | 2.7 s | 0 |
| `/work/american-airlines` | desktop | 100 | 96 | 100 | 92 | 0.8 s | 0 |

Case-study SEO 92 is caused by the homepage canonical. Field CrUX / PageSpeed Insights remained unavailable because the public API quota was exhausted. Preview Lighthouse against the Vercel login wall is invalid and unused.

### Engineering

| Command | Result |
|---|---|
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm test` | 7/7 pass |
| `npm run build` | Pass; `/admin/login`, `/admin/analytics`, `/admin/campaigns` render dynamically |
| `npm run test:e2e` | 108/108 pass after rebuild |
| `npm audit --omit=dev` | 11 vulnerabilities from the earlier QA pass: 1 critical, 8 high, 2 moderate; no framework upgrade in this phase |

## Defects and corrections

### P1 — Hidden Back to top control remained focusable

Corrected on the QA branch. Not live on production.

### P1 — First-party analytics persistence is not configured

Production `DATABASE_URL` is unset. Requires Vercel environment provisioning and Prisma migrate. Local PostgreSQL storage works.

### P1 — Administrative access is not configured

Production auth variables are unset. Requires Vercel environment provisioning.

### P1 — Admin pages were statically prerendered as unconfigured

- Issue: After secrets were supplied at runtime, `/admin/login` still served the build-time “not configured” page, and authenticated dashboard HTML redirected to login.
- Root cause: `readAdminSession()` returned before `cookies()` when auth was unset during `next build`, so Next.js statically generated the admin pages.
- Affected files: `lib/auth/session.ts`, `app/admin/login/page.tsx`, `app/admin/analytics/page.tsx`, `app/admin/campaigns/page.tsx`
- Correction: Always read cookies; mark admin pages `force-dynamic`.
- Validation: Local rebuild shows `/admin/login` as dynamic; configured local server renders the sign-in form and dashboard.

### P2 — Online résumé still displayed the portfolio URL

Corrected on the QA branch. Still live on production.

### P2 — Case study canonical URLs pointed at the homepage

Corrected on the QA branch. Still live on production.

### P2 — Lightbox focus restore and scroll lock

Corrected on the QA branch. Still live on production.

### P3 — Documented, not expanded

- Work page heading order
- Nested case-study header landmark
- Missing `og:image`
- npm audit findings requiring framework upgrades
- Inner-page `og:url` on current production still homepage for some routes

## Release information

| Item | Value |
|---|---|
| Production commit currently live | `f8257c8bd5a1461d2c771b270049d67eb2f0a449` |
| GitHub branch | `fix/portfolio-final-production-qa` |
| Pull request | https://github.com/LoHiDi-Dev/joel-premier-portfolio/pull/2 |
| Merge status | Not merged |
| Vercel preview | https://joel-premier-portfolio-git-fix-port-d8ce67-lohidi-devs-projects.vercel.app |
| Preview deployment | Success for `ffdebdb`; later branch commits pending push. Application not reachable without Vercel login |
| Production deployment status | Unchanged |

### Manual Vercel configuration

Do this in the existing project `lohidi-devs-projects/joel-premier-portfolio`. Do not commit these values.

1. Sign in to Vercel and open the project.
2. Open **Settings → Environment Variables**.
3. Add, for Production and Preview:
   - `DATABASE_URL` — PostgreSQL connection string reachable from Vercel
   - `AUTH_SECRET` — random string of at least 32 characters
   - `ADMIN_ALLOWED_EMAIL` — owner email
   - `ADMIN_PASSWORD` — owner password
4. Keep the existing production domain. Do not add a custom domain.
5. From a trusted machine with the production `DATABASE_URL`:

```bash
npx prisma migrate deploy
```

6. Redeploy after the variables are saved so the new runtime values are available.
7. Confirm:
   - `POST /api/analytics/events` returns `stored: true`
   - `/admin/login` shows the sign-in form
   - Owner login opens `/admin/analytics`
   - Unauthenticated `/api/admin/analytics` remains 401
8. Open the Preview URL while signed in to Vercel and recheck résumé, canonicals, Back to top, and lightbox before merge.

### Promotion rule

Do not merge PR #2 until:

1. An authenticated reviewer validates the actual preview application.
2. Production analytics and admin variables are set, migrated, and retested on the public URL.
3. The admin dynamic-route fix is on the preview deployment.

## Final decision

**NO-GO — Critical issues require resolution before certification.**

Current production still has a serious keyboard-accessibility defect, invalid case-study canonicals, unconfigured recruitment-analytics persistence, and unconfigured dashboard authentication. Local tests passed for the QA branch, including configured analytics and admin login, but production evidence does not support GO. The public portfolio can be browsed and the approved PDF can be downloaded. Portfolio 2.0 is not certified for active recruitment until preview validation, production promotion, and production analytics/admin verification succeed.
