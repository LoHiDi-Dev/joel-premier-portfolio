# Deployment runbook

## Project

- GitHub: `LoHiDi-Dev/joel-premier-portfolio`
- Vercel: `lohidi-devs-projects/joel-premier-portfolio`
- Production URL: https://joel-premier-portfolio.vercel.app/
- Production branch: `main`
- Implementation branch: `feature/portfolio-2.0`

Do not introduce a custom domain.

## Preview

Push `feature/portfolio-2.0` and use the existing GitHub/Vercel integration. Verify the preview before any production promotion.

## Environment

Set in Vercel:

- `NEXT_PUBLIC_SITE_URL`
- `DATABASE_URL` if dashboard persistence is required
- `AUTH_SECRET`
- `ADMIN_ALLOWED_EMAIL`
- `ADMIN_PASSWORD`

Confirm Web Analytics and Speed Insights are enabled on the Vercel project.

## Résumé verification

After deploy:

```bash
curl -sL https://joel-premier-portfolio.vercel.app/Joel_Premier_Senior_Product_Designer.pdf | shasum -a 256
```

Expected:

`5abf521b652288e70aaac6dc1e0bfaab67b7363138ca078d2f87d37ee6234f1b`

Legacy URL `/Joel_Premier_Senior_Product_Designer_Resume.pdf` must redirect to the canonical file.

## Production gate

Production release requires owner approval. This implementation prepares a pull request; it does not merge or promote production automatically.

## Rollback

1. In Vercel, promote the last known stable production deployment (`main` at `1398413` before this release).
2. Confirm the previous public site is restored.
3. Re-verify the résumé checksum of whichever document that deployment serves.
