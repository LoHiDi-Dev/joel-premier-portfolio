# Analytics architecture

## Providers

1. **Vercel Web Analytics** via `@vercel/analytics/next`. Collects page views after Web Analytics is enabled on the Vercel project.
2. **Vercel Speed Insights** via `@vercel/speed-insights/next` for real-user performance metrics.
3. **First-party recruitment events** posted to `/api/analytics/events` and stored only when `DATABASE_URL` is configured.

Custom Vercel events are attempted with `track()`. Vercel documents custom events as a Pro/Enterprise capability. First-party storage is the recruitment reporting path when custom events are unavailable.

## Failure behavior

Analytics failures never block public pages. The ingest route returns a non-fatal response if storage is missing. The dashboard shows a truthful not-configured state. Production does not substitute mock metrics.

## Privacy

- No raw IP persistence. Rate-limit keys are hashed in memory.
- No fingerprinting, session replay, or recruiter deanonymization.
- Campaign IDs are opaque hex values. Company names live only in the owner dashboard.
- Query strings other than the sanitized `ref` identifier are not stored.
- Admin and automated `webdriver` traffic is excluded from client event emission.

## Retention

Detailed aggregate events are intended for 90 days. Summary metrics may be kept up to 12 months, subject to owner approval. Campaign deletion removes the campaign, daily metrics, and associated first-party events.
