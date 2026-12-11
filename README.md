# Taha Acts Portfolio

Marketing site for Taha Acts.

## Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- Hosted on AWS Amplify; Cloudflare runs in front as a DNS, TLS, WAF and header proxy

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

CI in `.github/workflows/ci.yml` runs `npm ci`, `npm run lint`, `npm test`, and
`npm run build` on pushes to `main` and on pull requests.

## Deploying

### AWS Amplify (host)

```bash
npm run build                 # optional local check
aws amplifygen3 deploy        # preview
aws amplifygen3 deploy -e production
```

`amplify.jsonc` sets `spa_fallback` to `/index.html`, so client-side routes and
unknown paths render through the React router.

### Cloudflare (security layer, not host)

The app is **not** deployed to Cloudflare Pages. Cloudflare proxies the Amplify
origin with DNS, TLS, WAF, and response headers. Because of that, the repo does
not ship `public/_headers`, `public/_redirects`, or `wrangler.toml`; they only
work when Cloudflare hosts the files.

Full setup steps, the exact response header rule, alias redirects, WAF settings,
and the origin-bypass caveat are in [`cloudflare/README.md`](cloudflare/README.md).

The short version:

1. Move the domain to Cloudflare nameservers and recreate all DNS records.
2. Add the custom domain in Amplify, validate with **DNS only** records, then
   proxy the apex and `www` records.
3. Set SSL/TLS to **Full (strict)**, enable Always Use HTTPS, then HSTS.
4. Add the security headers with a **Response Header Transform Rule** in
   Cloudflare.
5. Deploy the Free Managed Ruleset in WAF.

Amplify's default `*.amplifyapp.com` hostname stays publicly reachable, so this
protects the custom domain, not a hidden origin.

## Security

- **Discord webhooks are hardcoded in `src/lib/discord.js` and are compiled into
  the public bundle.** This was a known audit finding and is intentionally left
  in place for now. Treat the URLs as compromised: rotate them in Discord before
  relying on them, and move submissions behind a server endpoint that keeps the
  webhook secret server-side, validates the payload, and applies rate limiting.
- Enquiries are sent directly from the browser to Discord. Client-side
  safeguards (length limits, a honeypot, a minimum fill time, and a per-browser
  cooldown) reduce casual spam but can be bypassed.
- Security headers are configured as a Cloudflare **Response Header Transform
  Rule**, not as files in this repo: `X-Frame-Options: DENY`,
  `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`,
  `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, HSTS, and a
  Content-Security-Policy. See [`cloudflare/README.md`](cloudflare/README.md).
  Requests sent directly to the Amplify hostname bypass Cloudflare and do not
  receive these headers.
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
- `spa_fallback` in `amplify.jsonc`; alias paths are normalised by the client
  router and can also be redirected at the edge with Cloudflare Single
  Redirects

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

- `cloudflare/README.md` — Cloudflare proxy security layer (headers, TLS, WAF,
  redirects)
- `src/lib/routes.js` — path normalisation and client-side route resolution
- `src/lib/enquiry.js` — validation and abuse heuristics (unit tested)
- `src/lib/seo.js` — per-route metadata
- `src/lib/useModalA11y.js` — focus trap, Escape, scroll lock, focus restore
- `src/data/pricingTiers.js` — single source of truth for package ids, labels,
  and dropdown options
