# calctax.in — Salary TDS Calculator India 2027 & Tax Reduction Tools

Indian Income Tax, TDS (Section 392 / 192, 194A, 194I, 194IB), HRA Exemption (Section 10(13A)), and EPF Interest (8.25%) web application for **FY 2026-27 (AY 2027-28)**.

## Features
- **Salary TDS Calculator India 2027**: Instant monthly & annual TDS under New Tax Regime (default, ₹75,000 standard deduction, Section 87A rebate up to ₹12 lakh) and Old Tax Regime.
- **Dedicated URLs per page**: Separate routes (`/tds-calculator`, `/tds-on-salary-calculator`, `/tds-on-fd-calculator`, `/tds-on-rent-calculator`, `/hra-exemption-calculator`, `/epf-interest-calculator`, `/tds-rates-2026-27`, `/pf-withdrawal-guide`, `/form-15g-pf-withdrawal`, `/tds-vs-tcs`, `/guides`, `/about-us`, `/contact-us`, `/disclaimer`, `/privacy-policy`, `/terms-and-conditions`).
- **Centralized Per-Page SEO**: Update titles, descriptions, keywords, canonical URLs, OpenGraph, and JSON-LD in `src/data/pageSeo.ts`.
- **Light Violet Theme & PDF Export**: Clean light-violet UI with instant Copy, WhatsApp share, and client-side PDF summary download.

## Local Development

```bash
npm install --legacy-peer-deps
npm run dev
```

## Deploy to Vercel (via GitHub)

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects `vercel.json`:
   - **Framework Preset**: Vite
   - **Install Command**: `npm install --legacy-peer-deps`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy** — all SPA routes, `sitemap.xml`, `robots.txt`, and favicons are pre-configured.
