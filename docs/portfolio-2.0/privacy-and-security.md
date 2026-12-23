# Privacy and security

## Controls

- Public pages do not require authentication or a private dashboard
- No administrator credentials or database connection strings are committed
- Native Vercel Analytics and Speed Insights are the only analytics providers
- UTM values are sanitized before they are attached to custom events
- No first-party visitor database is maintained by this application

## Remaining provisioning

Enable Web Analytics and Speed Insights on the existing Vercel project. No `DATABASE_URL`, `AUTH_SECRET`, `ADMIN_ALLOWED_EMAIL`, or `ADMIN_PASSWORD` values are required.
