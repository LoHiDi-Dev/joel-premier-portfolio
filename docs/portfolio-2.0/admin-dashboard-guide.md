# Portfolio Intelligence dashboard

Route: `/admin/analytics`  
Campaigns: `/admin/campaigns`  
Login: `/admin/login`

These routes are omitted from public navigation, sitemap, and robots. Authentication is enforced in middleware and again in each admin API.

## Required environment

- `AUTH_SECRET` – at least 32 characters
- `ADMIN_ALLOWED_EMAIL`
- `ADMIN_PASSWORD`
- `DATABASE_URL` – PostgreSQL, for stored reports and campaigns

If authentication is unset, the login page explains that access is not configured. If the database is unset, the dashboard states that reports are unavailable. Public pages continue to work.

## What the dashboard can show

When the database is configured: recorded events, case study views, résumé views, download clicks, contact clicks, campaign-attributed events, traffic classification, device category, funnel counts, and campaign tables.

The dashboard does not report unique visitors. Campaign company names describe the link that was used, not a verified visitor identity.

Timezone for display defaults: America/Chicago. Timestamps are stored in UTC.
