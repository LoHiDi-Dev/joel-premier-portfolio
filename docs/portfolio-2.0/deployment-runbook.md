# Deployment runbook

## Project

- GitHub: `LoHiDi-Dev/joel-premier-portfolio`
- Vercel: `lohidi-devs-projects/joel-premier-portfolio`
- Production URL: https://joel-premier-portfolio.vercel.app/
- Production branch: `main`

Do not introduce a custom domain.

## Preview

Push the working branch and use the existing GitHub/Vercel integration. Verify the preview before any production promotion.

## Environment

The application does not require database or admin authentication variables.

Optional:

- `NEXT_PUBLIC_SITE_URL`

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

Production release requires owner approval.

## Rollback

1. In Vercel, promote the last known stable production deployment.
2. Confirm the previous public site is restored.
3. Re-verify the résumé checksum of whichever document that deployment serves.
