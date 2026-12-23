# Analytics architecture

## Providers

1. **Vercel Web Analytics** via `@vercel/analytics/next`. Collects page views after Web Analytics is enabled on the Vercel project.
2. **Vercel Speed Insights** via `@vercel/speed-insights/next` for real-user performance metrics.
3. **Native custom events** sent with `track()` from `@vercel/analytics` for recruitment interactions such as résumé views, case-study opens, and contact clicks.

Campaign attribution uses standard UTM query parameters. Vercel Web Analytics records UTM values on page views. The site also attaches sanitized UTM values to native custom events when they are present.

There is no first-party event database, custom analytics API, or private admin dashboard.

## Failure behavior

Analytics failures never block public pages. The public portfolio does not require `DATABASE_URL`, `AUTH_SECRET`, `ADMIN_ALLOWED_EMAIL`, or `ADMIN_PASSWORD`.

## Privacy

- No first-party event storage.
- No fingerprinting, session replay, or recruiter deanonymization.
- UTM values should describe the outreach channel, not a visitor identity.
- Automated `webdriver` traffic is excluded from client event emission.

## Reporting

Review page views, referrers, UTM campaigns, custom events, and Speed Insights in the Vercel project dashboard.
