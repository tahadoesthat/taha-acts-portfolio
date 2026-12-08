# taha-acts-portfolio

Marketing site and Paddle checkout for Taha Acts.

## Hosting

Deployed with AWS Amplify Gen 3 (`amplify.jsonc`):

| Environment | URL |
| --- | --- |
| production | https://taha-acts-portfolio.amplify.app |
| preview | https://preview-e5zx--taha-acts-portfolio.amplify.app |

Pushes to `main` deploy to production; other branches deploy to preview.

The site previously ran on Vercel (`vercel.json` and the Vercel project are still present).

## Local development

```bash
npm install
npm run dev
```

Create `.env` from `.env.example` and fill in the Paddle sandbox values. The Paddle client token and price IDs are public (they are inlined into the browser bundle), so they live in Amplify environment variables set with:

```bash
aws amplifygen3 var set VITE_PADDLE_ENV sandbox -e preview -e production
```

## Deploying

```bash
npm run build                 # optional local check
aws amplifygen3 deploy        # preview
aws amplifygen3 deploy -e production
```

`/checkout` and `/welcome` are client-side routes, served through `"spa_fallback": "/index.html"` in `amplify.jsonc`.
