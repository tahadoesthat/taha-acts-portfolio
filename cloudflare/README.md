# Cloudflare security layer

This site is **hosted on AWS Amplify**. Cloudflare sits in front of it as a
reverse proxy for DNS, TLS, WAF, DDoS protection, caching, and response
headers. The application is not deployed to Cloudflare Pages, so
`public/_headers`, `public/_redirects`, and `wrangler.toml` were removed on
purpose. Those files are Cloudflare Pages only; they do nothing when Cloudflare
proxies an Amplify origin.

## What this layer does and does not do

It does:

- hide the origin IP behind Cloudflare's anycast network
- terminate TLS at the edge and enforce HTTPS
- apply WAF managed rules and custom rules
- inject security headers on every response served through Cloudflare
- cache static assets and absorb DDoS traffic

It does not:

- hide `https://taha-acts-portfolio.amplify.app`. The Amplify origin stays
  public, so anyone who knows that URL bypasses Cloudflare entirely.
- protect the Discord webhook. The enquiry form posts from the browser
  directly to `discord.com`, which is not behind this zone.

## 1. Put the domain on Cloudflare

The Free plan requires Cloudflare to be the authoritative DNS provider. There
is no proxy-only mode on Free; a partial/CNAME setup requires Business or
Enterprise.

1. Add the domain in the Cloudflare dashboard and copy the assigned
   nameservers.
2. Recreate every existing DNS record at Cloudflare first, especially MX, SPF,
   DKIM, and DMARC. Changing nameservers moves all DNS, not just the website.
3. If DNSSEC is enabled at the current registrar, remove the DS record before
   the switch, then enable DNSSEC in Cloudflare afterwards.
4. Change the nameservers at the registrar and wait until the zone is
   **Active**.

## 2. Attach the domain to Amplify

1. Amplify console > the app > **Hosting > Custom domains > Add domain**.
2. Choose external DNS / manual. Amplify returns:
   - an ACM validation CNAME such as `_abc123` > `_abc123.acm-validations.aws`
   - routing CNAMEs for the apex and `www`, pointing at an Amplify or
     CloudFront hostname
3. Add all records in Cloudflare DNS with proxy status **DNS only** (grey
   cloud) first. Amplify cannot verify proxied records.
4. Wait until Amplify reports the domain as available and the certificate as
   issued (usually minutes, up to 48 hours).
5. Set the routing CNAMEs for `@` and `www` to **Proxied** (orange cloud).
   Keep the ACM validation record **DNS only** permanently. AWS renews the
   certificate through it, and proxying it breaks renewal.

Cloudflare flattens the apex CNAME automatically, so the root domain works.

## 3. TLS

Cloudflare > **SSL/TLS**:

- Encryption mode: **Full (strict)**. Amplify provides a valid ACM
  certificate. Flexible mode causes redirect loops.
- **Always Use HTTPS**: on
- Minimum TLS version: 1.2
- TLS 1.3: on
- HSTS: on, after HTTPS is confirmed for the apex and `www`

Do not enable HSTS `preload` until every subdomain is HTTPS-only. Preload is a
long-term commitment.

## 4. Security headers

Cloudflare > **Rules > Overview > Create rule > Response Header Transform
Rule**.

- Name: `Security headers`
- Match: all incoming requests, with this expression so challenge pages are
  not broken:

```txt
not cf.response.error_type in {"managed_challenge" "iuam" "legacy_challenge" "country_challenge" "precursor_interstitial"}
```

Add each header with **Set static** (not Add static) so an origin header with
the same name is replaced:

| Header | Value |
| --- | --- |
| `X-Frame-Options` | `DENY` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()` |
| `Cross-Origin-Opener-Policy` | `same-origin` |
| `Cross-Origin-Resource-Policy` | `same-origin` |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https://discord.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; worker-src 'self'; manifest-src 'self'; upgrade-insecure-requests` |

Free plan limits: 10 active Transform Rules, up to 30 headers per rule.

Notes:

- `connect-src https://discord.com` is required because the enquiry form posts
  to Discord from the browser. Remove it if the form is later moved behind a
  Worker endpoint.
- If you enable Cloudflare Web Analytics, also allow
  `https://static.cloudflareinsights.com` in `script-src` and
  `https://cloudflareinsights.com` in `connect-src`.
- Leave Scrape Shield's Email Address Obfuscation off. It injects inline
  scripts that a strict CSP blocks.
- Bot Fight Mode injects an inline JavaScript detection snippet. With this CSP
  it will log a console error and the detection will not run. Challenge pages
  still work because of the expression above. Do not add `'unsafe-inline'` just
  to silence it.

## 5. Alias redirects (optional)

The client router already normalises these paths in
`src/lib/routes.js`, but edge redirects are better for SEO. Free plan includes
10 Single Redirects. Create them under **Rules > Overview > Create rule >
Redirect Rule**, status `301`:

| Request path | Target path |
| --- | --- |
| `/privacy` | `/privacy-policy` |
| `/refund` | `/refund-policy` |
| `/refunds` | `/refund-policy` |
| `/terms` | `/terms-of-service` |
| `/cookies` | `/cookie-policy` |
| `/cookie` | `/cookie-policy` |
| `/checkout` | `/` |
| `/welcome` | `/` |

## 6. WAF and bot protection

- **Security > WAF > Managed rules**: deploy the **Cloudflare Free Managed
  Ruleset**.
- **Security > Bots**: Bot Fight Mode is optional. See the CSP note above.
- **Security > WAF > Rate limiting**: the Free plan includes one rule, but it
  cannot protect the enquiry form. The form posts to `discord.com`, not to this
  zone. A rate limit on page requests only affects real visitors.
- Optional custom rule for a static site: block methods other than `GET` and
  `HEAD`, excluding `/cdn-cgi/`.

## 7. Verify

```powershell
curl.exe -I https://yourdomain.com/
curl.exe -I https://yourdomain.com/privacy-policy
curl.exe -I https://taha-acts-portfolio.amplify.app/
```

The first two should return `200` with the CSP, HSTS, and
`X-Frame-Options: DENY`. The third checks the bypass: the Amplify hostname
still answers without Cloudflare, by design.

Also open the site in a browser and check the console for CSP errors. Test the
enquiry form end to end, since `connect-src` must allow the Discord request.

## Reintroducing Pages later

If the site ever moves to Cloudflare Pages, recreate `public/_headers` and
`public/_redirects` from the tables above. Do not add a top-level
`public/404.html`: it disables Pages' SPA fallback and client-side legal routes
would return 404.
