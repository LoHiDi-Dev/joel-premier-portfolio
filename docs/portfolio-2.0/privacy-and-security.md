# Privacy and security

## Controls

- Owner-only authentication with allowlisted email and password from environment variables
- HttpOnly session cookie, 8-hour expiry
- Same-origin checks on state-changing admin requests
- Login and event rate limiting
- Admin APIs return 401 when unauthenticated
- CSV export strips formula prefixes
- Campaign IDs are validated against `^[a-z0-9]{8,32}$`
- No administrator credentials are committed

## Remaining provisioning

Production secrets must be set in Vercel, not in Git. Database migrations should be applied with `npx prisma migrate deploy` after `DATABASE_URL` is available.
