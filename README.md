# Taha Acts Portfolio

Marketing site for Taha Acts.

## Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- Hosted on AWS Amplify Gen 3 (`amplify.jsonc`)

| Environment | URL |
| --- | --- |
| production | https://taha-acts-portfolio.amplify.app |
| preview | https://preview-e5zx--taha-acts-portfolio.amplify.app |

Pushes to `main` deploy to production; other branches deploy to preview.

## Local development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` and set `VITE_ENQUIRY_ENDPOINT` if you want the contact form to work:

```bash
cp .env.example .env
# edit .env with your backend endpoint
npm run dev
```

## Deploying

```bash
npm run build                 # optional local check
aws amplifygen3 deploy        # preview
aws amplifygen3 deploy -e production
```

## Environment variables

`VITE_*` variables are inlined into the client bundle at build time, so **never put secrets** (Discord webhooks, API keys, tokens) in them.

| Variable | Purpose |
| --- | --- |
| `VITE_ENQUIRY_ENDPOINT` | Backend URL that receives contact-form enquiries (POST JSON). Required for the form to submit. Set this in the Amplify console environment variables or `.env` locally. Without it, the form shows a clear configuration error instead of submitting. |

The endpoint should accept `POST` with a JSON body like:

```json
{
  "source": "taha-acts-website",
  "timestamp": "2026-12-10T00:00:00.000Z",
  "fields": [
    { "name": "Name", "value": "...", "inline": false },
    { "name": "Contact", "value": "...", "inline": false },
    { "name": "Business", "value": "...", "inline": false },
    { "name": "Package", "value": "...", "inline": false },
    { "name": "Message", "value": "...", "inline": false }
  ]
}
```

## Security

- No secrets are stored in client-side code. The previous Discord webhook URLs were removed from the bundle; enquiries now go to `VITE_ENQUIRY_ENDPOINT`.
- Security headers are served from `public/_headers` (X-Frame-Options `DENY`, X-Content-Type-Options `nosniff`, Referrer-Policy, Permissions-Policy, and a Content-Security-Policy).
- All `target="_blank"` links use `rel="noopener noreferrer"`.
- No online payments are collected on the site; invoices are sent personally after consultation.

## Crawler & AI discoverability

The site is optimized to be discovered by search engines and AI crawlers worldwide:

- `public/robots.txt` — allows all crawlers, points to the sitemap
- `public/sitemap.xml` — homepage plus all legal pages
- `public/llms.txt` — human/AI-readable summary of the site and offerings
- `public/manifest.json` — web app manifest
- Open Graph + Twitter Card meta tags and canonical URL on every page
- JSON-LD structured data (`Organization`, `WebSite`) in `index.html`
- Client-side routes for legal pages (`/privacy-policy`, `/refund-policy`, `/terms-of-service`, `/cookie-policy`) served through `"spa_fallback": "/index.html"` in `amplify.jsonc`

## Legal routes

`/privacy-policy`, `/refund-policy`, `/terms-of-service`, and `/cookie-policy` are client-side routes. Edit legal copy in `src/data/legalContent.jsx`.

## Cookie consent

Cookie consent is stored in `localStorage` under `taha-acts:cookie-consent` (see `src/lib/cookieConsent.js`). The banner and preferences dialog live in `src/components/CookieBanner.jsx`, and the footer's **Cookie settings** button reopens them. Bump `COOKIE_CONSENT_VERSION` before introducing a new optional cookie category or provider so visitors are asked again.
