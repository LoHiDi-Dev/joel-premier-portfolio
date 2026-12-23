# Portfolio 2.0 – Baseline audit

Audit date: 23 December 2026  
Repository: `LoHiDi-Dev/joel-premier-portfolio`  
Working branch: `feature/portfolio-2.0`  
Production branch: `main` at `1398413` (`Replace CVS branding with Aetna and update resume`)  
Production URL: https://joel-premier-portfolio.vercel.app/

## Repository and deployment

- Local branch `feature/portfolio-2.0` was created from `main` and is unpublished.
- Remote also contains `portfolio-2027-alignment` (`7177a5a`), which adds a production-only Vercel Insights script in `app/layout.tsx`. That commit is not on `main` and is not live.
- Production currently matches `main`: title still reads “Open to New Opportunities”; public résumé URL still serves `Joel_Premier_Senior_Product_Designer_Resume.pdf`.
- Deployed PDF SHA-256: `b2173f46a8fba3932f61d174efa7258ef3bb07a1b7240de707ff3bd7813a0956` (520,540 bytes). This does **not** match the authoritative checksum.
- Authoritative source PDF verified:
  - Path: `/Users/lohidijoelgnakale/Desktop/JOEL PREMIER RESUME TO SEND TODAY/2027_resume/Joel_Premier_Senior_Product_Designer.pdf`
  - SHA-256: `5abf521b652288e70aaac6dc1e0bfaab67b7363138ca078d2f87d37ee6234f1b`
  - Pages: 2, selectable text present
  - Copied locally to `public/Joel_Premier_Senior_Product_Designer.pdf` with the matching checksum.

## Architecture

Existing Next.js 16 App Router site with TypeScript, Tailwind CSS 4, Framer Motion, and shared case-study templates. Public routes: `/`, `/work`, `/work/[slug]`, `/about`, `/resume`, `/contact`.

In-progress Portfolio 2.0 work already on disk, uncommitted:

- Central professional identity in `lib/professional.ts`
- Authoritative PDF copy and résumé redirects in `next.config.ts`
- Homepage designation, experience, expertise, and featured-work updates
- Analytics, campaign, auth, Prisma, admin, sitemap, robots, and privacy scaffolding

## Production content gaps

- Homepage does not yet show `12+` years, the Dallas designation, or the approved supporting narrative.
- Contact location on the live/source contact page is Irving, TX rather than Dallas, Texas.
- Aetna case-study hero still uses “Senior Product Designer” in places.
- Tractor Supply narrative cites Baymard rather than the résumé’s Nielsen Norman Group audit.
- American Airlines is published, but the narrative under-covers Basic Economy, booking, check-in, and kiosk work documented on the résumé.
- Jillamy still contains a “full-stack implementation” claim that is not on the authoritative résumé.
- Header, footer, and several CTAs still say “Resume” and some download the legacy filename through `/resume` rather than a single canonical asset.
- Production HTML did not include Vercel Analytics or Speed Insights scripts.

## Analytics and security

- Owner reports Vercel Web Analytics enabled at the project level.
- Production source on `main` does not integrate `@vercel/analytics` or `@vercel/speed-insights`.
- No first-party recruitment events, campaign attribution, or owner dashboard exist in production.
- No database, auth secrets, or admin allowlist are configured in this workspace.

## Assets and case studies

Five professional case studies exist: Jillamy, Ulta Beauty, Tractor Supply, Aetna, American Airlines. Visual assets are present under `public/jillamy`, `public/ulta`, `public/tsc`, `public/aetna`, and `public/aa`. American Airlines supporting images are primarily wireframes and service-page screenshots; they should be labeled as explorations or documented artifacts rather than implied as complete production galleries.

## Risks carried into implementation

1. Replacing the PDF without cache-busting headers and legacy redirects would leave recruiters on the obsolete document.
2. Analytics and the private dashboard cannot be fully verified in production until the preview/production deploy and environment variables exist.
3. Vercel CLI is not authenticated in this environment; preview deploys depend on the existing GitHub integration after the branch is pushed.
4. Dashboard persistence requires `DATABASE_URL`. Until that is provisioned, public pages must keep working and the dashboard must show a truthful not-configured state.
