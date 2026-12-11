# Taha Acts Portfolio

Marketing site for Taha Acts.

## Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- Deployed as a static site (Cloudflare Pages recommended; AWS Amplify config retained)

| Environment | URL |
| --- | --- |
| production | https://taha-acts-portfolio.amplify.app |
| preview | https://preview-e5zx--taha-acts-portfolio.amplify.app |

## Local development

```bash
npm install
npm run dev
```

No environment variables are required. Enquiries are currently sent directly
from the browser to Discord (see **Security** below).

## Testing

```bash
npm test          # Node's built-in test runner (pure logic)
npm run build     # production build check
```

CI in `.github/workflows/ci.yml` runs `npm ci`, `npm test`, and `npm run build`
on pushes to `main` and on pull requests.

## Deploying

### Cloudflare Pages (recommended)

`public/_headers` and `public/_redirects` are copied into `dist` by Vite and are
applied by Cloudflare Pages. `wrangler.toml` records the build output directory.
Do not add a top-level `public/404.html`: it disables Cloudflare Pages' built-in
SPA fallback and client-side routes would return 404.

1. Create a Cloudflare Pages project connected to this repository.
2. Build command: `npm run build`
3. Build output directory: `dist`
4. Deploy. Security headers and the SPA fallback are applied automatically.

You can also deploy a local build with `npx wrangler pages deploy dist`.

### AWS Amplify (existing)

```bash
npm run build                 # optional local check
aws amplifygen3 deploy        # preview
aws amplifygen3 deploy -e production
```

Amplify Hosting does **not** read `public/_headers`. If Amplify remains the
production host, configure the same headers through Amplify custom headers
(`customHttp.yml` or the console). Otherwise the CSP, HSTS, and other headers in
`public/_headers` will not be served.

## Security

- **Discord webhooks are hardcoded in `src/lib/discord.js` and are compiled into
  the public bundle.** This was a known audit finding and is intentionally left
  in place for now. Treat the URLs as compromised: rotate them in Discord before
  relying on them, and move submissions behind a server endpoint that keeps the
  webhook secret server-side, validates the payload, and applies rate limiting.
- Enquiries are sent directly from the browser to Discord. Client-side
  safeguards (length limits, a honeypot, a minimum fill time, and a per-browser
  cooldown) reduce casual spam but can be bypassed.
- Security headers are defined in `public/_headers` and are applied by
  Cloudflare Pages: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`,
  `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`,
  `Cross-Origin-Resource-Policy`, HSTS, and a Content-Security-Policy.
- All `target="_blank"` links use `rel="noopener noreferrer"`.
- No online payments are collected on the site; invoices are sent personally
  after consultation.

## Crawler & AI discoverability

- `public/robots.txt` — allows all crawlers, points to the sitemap
- `public/sitemap.xml` — homepage plus all legal pages
- `public/llms.txt` — human/AI-readable summary of the site and offerings
- `public/manifest.json` — web app manifest
- Static Open Graph + Twitter Card tags in `index.html`; legal pages and the
  404 view update the title, description, canonical URL, and social tags at
  runtime (`src/lib/seo.js`)
- JSON-LD structured data (`Organization`, `WebSite`) in `index.html`
- Client-side routes for legal pages (`/privacy-policy`, `/refund-policy`,
  `/terms-of-service`, `/cookie-policy`) with a dedicated not-found view
- `spa_fallback` in `amplify.jsonc`; Cloudflare Pages uses its built-in SPA
  fallback (unknown paths return `index.html` as long as there is no top-level
  `404.html`). `_redirects` only canonicalises alias paths.

## Legal routes

`/privacy-policy`, `/refund-policy`, `/terms-of-service`, and `/cookie-policy`
are client-side routes. Edit legal copy in `src/data/legalContent.jsx`; shared
navigation metadata lives in `src/data/legalNav.js`.

## Cookie consent

Cookie consent is stored in `localStorage` under `taha-acts:cookie-consent`
(see `src/lib/cookieConsent.js`). The site currently uses only strictly
necessary cookies/local storage, so the banner records acknowledgement and the
preferences dialog explains that there are no optional categories to opt into.
The footer's **Cookie settings** button reopens the dialog. Bump
`COOKIE_CONSENT_VERSION` before introducing a new optional cookie category or
provider so visitors are asked again.

## Project structure

- `src/lib/routes.js` — path normalisation and client-side route resolution
- `src/lib/enquiry.js` — validation and abuse heuristics (unit tested)
- `src/lib/seo.js` — per-route metadata
- `src/lib/useModalA11y.js` — focus trap, Escape, scroll lock, focus restore
- `src/data/pricingTiers.js` — single source of truth for package ids, labels,
  and dropdown options
