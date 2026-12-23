# Joel Premier Portfolio

Professional portfolio for Joel Stefano Premier, Senior Product Designer. Built with Next.js, TypeScript, and Tailwind CSS.

Production: https://joel-premier-portfolio.vercel.app/

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Vercel Web Analytics and Speed Insights
- Optional Prisma + PostgreSQL for Portfolio Intelligence

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The public site runs without analytics database credentials. The private dashboard requires the variables in `.env.example`.

## Scripts

- `npm run dev` – development server
- `npm run build` – generate Prisma client and create a production build
- `npm run start` – start the production server
- `npm run lint` – ESLint
- `npm run typecheck` – TypeScript
- `npm test` – content and résumé regression tests
- `npm run test:e2e` – Playwright coverage

## Architecture

- `lib/professional.ts` – authoritative identity, résumé path, and employment data
- `app/` – public pages, admin routes, and APIs
- `components/` – public UI and admin dashboard
- `docs/portfolio-2.0/` – audit, analytics, privacy, QA, and deployment notes

## Case studies

- `/work/jillamy`
- `/work/ulta-beauty`
- `/work/tractor-supply-co`
- `/work/aetna`
- `/work/american-airlines`

## Résumé

Canonical PDF: `/Joel_Premier_Senior_Product_Designer.pdf`

Legacy URLs redirect to that file.

## Deployment

Use the existing Vercel project. Do not create a new project or custom domain. See `docs/portfolio-2.0/deployment-runbook.md`.
