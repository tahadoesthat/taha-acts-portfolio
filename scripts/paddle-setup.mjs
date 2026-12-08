/**
 * One-off Paddle sandbox catalog setup.
 *
 * Reads a sandbox API key from `.paddle-sandbox-key` (or PADDLE_SANDBOX_API_KEY),
 * then:
 *   1. Reads checkout settings (payment methods, tax, balance currency, checkout URL, domains).
 *   2. Creates/reuses the Starter, Growth and Pro products.
 *   3. Creates/reuses monthly and yearly prices for each product.
 *   4. Creates a sandbox client-side token (or reuses one already in .env).
 *   5. Sets the default payment link to https://www.tahaacts.com/#packages.
 *   6. Writes the price IDs and client token to `.env`.
 *   7. Writes a secret-free report to `.paddle-setup-report.json`.
 *
 * The key is never printed, and it is never written to .env or the report.
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const BASE = 'https://sandbox-api.paddle.com';
const KEY_PATH = path.join(ROOT, '.paddle-sandbox-key');
const ENV_PATH = path.join(ROOT, '.env');
const REPORT_PATH = path.join(ROOT, '.paddle-setup-report.json');
const CHECKOUT_URL = 'https://www.tahaacts.com/#packages';
const REQUEST_TIMEOUT_MS = 30_000;
const MAX_RETRIES = 4;
const MAX_RETRY_DELAY_MS = 60_000;

const TIERS = [
  { envKey: 'STARTER', name: 'Starter', description: 'Get Online', monthly: 3499, yearly: 41988, setup: 7500 },
  { envKey: 'GROWTH', name: 'Growth', description: 'Get Noticed', monthly: 4999, yearly: 59988, setup: 15000 },
  { envKey: 'PRO', name: 'Pro', description: 'Get Customers', monthly: 8999, yearly: 107988, setup: 30000 },
];

const startedAt = Date.now();

function log(message) {
  const seconds = ((Date.now() - startedAt) / 1000).toFixed(1);
  console.log(`[paddle-setup ${seconds}s] ${message}`);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function readKey() {
  const fromEnv = process.env.PADDLE_SANDBOX_API_KEY?.trim();
  if (fromEnv) return fromEnv;

  try {
    const raw = await readFile(KEY_PATH, 'utf8');
    const key = raw.trim();
    if (key && !key.includes('PASTE_YOUR_PADDLE_SANDBOX_API_KEY_HERE')) {
      return key;
    }
  } catch {
    // Fall through to the error below.
  }

  throw new Error(
    `No sandbox API key found. Open ${KEY_PATH} and replace the placeholder with your key (or set PADDLE_SANDBOX_API_KEY).`
  );
}

const apiKey = await readKey();

async function api(pathname, { method = 'GET', body } = {}, attempt = 0) {
  const label = `${method} ${pathname}`;

  try {
    const response = await fetch(`${BASE}${pathname}`, {
      method,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    // Sandbox has a low burst limit. Honour Retry-After and retry.
    if (response.status === 429 && attempt < MAX_RETRIES) {
      const retryAfter = Number(response.headers.get('retry-after'));
      const delay = Math.min(
        Number.isFinite(retryAfter) && retryAfter > 0
          ? retryAfter * 1000
          : 1000 * 2 ** attempt,
        MAX_RETRY_DELAY_MS
      );
      log(
        `${label} rate-limited; retrying in ${Math.round(delay / 1000)}s ` +
          `(retry ${attempt + 1}/${MAX_RETRIES})`
      );
      await sleep(delay + 250);
      return api(pathname, { method, body }, attempt + 1);
    }

    const text = await response.text();
    let json = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      json = { raw: text };
    }

    if (!response.ok) {
      const detail =
        json?.error?.detail ||
        json?.error?.code ||
        (typeof text === 'string' ? text.slice(0, 300) : '');
      const error = new Error(
        `${label} failed with ${response.status}: ${detail}`
      );
      error.status = response.status;
      error.body = json;
      throw error;
    }

    return json;
  } catch (error) {
    const retryable =
      error.name === 'TimeoutError' ||
      error.name === 'AbortError' ||
      error.code === 'ETIMEDOUT' ||
      error.code === 'ECONNRESET';

    if (retryable && attempt < MAX_RETRIES) {
      const delay = Math.min(1000 * 2 ** attempt, MAX_RETRY_DELAY_MS);
      log(
        `${label} timed out; retrying in ${Math.round(delay / 1000)}s ` +
          `(retry ${attempt + 1}/${MAX_RETRIES})`
      );
      await sleep(delay);
      return api(pathname, { method, body }, attempt + 1);
    }

    throw error;
  }
}

function nextPath(next) {
  if (!next) return null;
  return next.startsWith('http') ? next.replace(BASE, '') : next;
}

async function apiAll(pathname) {
  const items = [];
  const seen = new Set();
  let next = pathname;
  let page = 0;

  while (next) {
    page += 1;
    if (seen.has(next)) {
      log(`${pathname}: pagination cursor repeated, stopping`);
      break;
    }
    seen.add(next);

    const response = await api(next);
    const batch = response?.data ?? [];
    items.push(...batch);

    const following = nextPath(response?.meta?.pagination?.next);

    // Some sandbox responses return a `next` link even when the page is
    // empty, which loops forever. An empty page means we're done.
    if (batch.length === 0) {
      log(`${pathname} page ${page}: empty page, stopping`);
      break;
    }

    log(
      `${pathname} page ${page}: ${batch.length} item(s)${
        following ? ', more pages' : ''
      }`
    );
    next = following;

    if (page >= 50) {
      log(`${pathname}: page cap reached, stopping`);
      break;
    }
  }

  return items;
}

async function tryGet(pathname) {
  try {
    const data = (await api(pathname))?.data;
    return { ok: true, data };
  } catch (error) {
    return { ok: false, status: error.status ?? null, error: error.message };
  }
}

async function tryPatch(pathname, body) {
  try {
    const data = (await api(pathname, { method: 'PATCH', body }))?.data;
    return { ok: true, data };
  } catch (error) {
    return { ok: false, status: error.status ?? null, error: error.message };
  }
}

async function main() {
  log('Starting sandbox setup');

  const report = {
    generatedAt: new Date().toISOString(),
    environment: 'sandbox',
    settings: {},
    catalog: {},
    warnings: [],
  };

  // ---------------------------------------------------------------------
  // 1. Read settings (never modify them).
  // ---------------------------------------------------------------------
  log('1/5 Reading settings');
  const balanceCurrency = await tryGet('/settings/balance-currency');
  log(`  balance currency: ${balanceCurrency.ok ? 'ok' : balanceCurrency.status}`);

  const tax = await tryGet('/settings/tax');
  log(`  tax: ${tax.ok ? 'ok' : tax.status}`);

  const paymentMethods = await tryGet('/settings/checkout-payment-methods');
  log(`  payment methods: ${paymentMethods.ok ? 'ok' : paymentMethods.status}`);

  const checkoutUrl = await tryGet('/settings/checkout-url');
  log(`  checkout URL: ${checkoutUrl.ok ? 'ok' : checkoutUrl.status}`);

  const domains = await tryGet('/checkout-domains');
  log(`  checkout domains: ${domains.ok ? 'ok' : domains.status}`);

  report.settings = {
    balanceCurrency,
    tax,
    paymentMethods,
    checkoutUrl,
    domains,
  };

  const balanceCurrencyCode =
    balanceCurrency?.data?.currency_code ||
    balanceCurrency?.data?.balance_currency?.code ||
    null;

  // The portfolio advertises USD prices ($34.99 / $49.99 / $89.99), so the
  // base catalog currency is USD. Paddle localises it per visitor at preview
  // and checkout time.
  const currencyCode = 'USD';
  if (balanceCurrencyCode && balanceCurrencyCode !== 'USD') {
    report.warnings.push(
      `Balance currency is ${balanceCurrencyCode}; catalog prices were created in USD to match the site's $ prices.`
    );
  }

  // ---------------------------------------------------------------------
  // 2. Products and prices.
  // ---------------------------------------------------------------------
  log('2/5 Loading existing products and prices');
  const products = await apiAll('/products');
  const prices = await apiAll('/prices');

  log('3/5 Ensuring products and prices');
  const ensureProduct = async (tier) => {
    const existing = products.find(
      (product) => product.name?.trim().toLowerCase() === tier.name.toLowerCase()
    );
    if (existing) {
      log(`  ${tier.name} product: reused ${existing.id}`);
      return existing;
    }

    const created = await api('/products', {
      method: 'POST',
      body: {
        name: tier.name,
        description: tier.description,
        tax_category: 'standard',
        type: 'standard',
      },
    });
    await sleep(500);
    products.push(created.data);
    log(`  ${tier.name} product: created ${created.data.id}`);
    return created.data;
  };

  const ensurePrice = async (tier, product, interval, amount) => {
    const existing = prices.find(
      (price) =>
        price.product_id === product.id &&
        price.billing_cycle?.interval === interval &&
        price.unit_price?.amount === String(amount) &&
        price.unit_price?.currency_code === currencyCode
    );
    if (existing) {
      log(`  ${tier.name} ${interval}: reused ${existing.id}`);
      return { price: existing, created: false };
    }

    const created = await api('/prices', {
      method: 'POST',
      body: {
        description: `${tier.name} ${interval}`,
        product_id: product.id,
        unit_price: { amount: String(amount), currency_code: currencyCode },
        billing_cycle: { interval, frequency: 1 },
        quantity: { minimum: 1, maximum: 1 },
        tax_mode: 'account_setting',
      },
    });
    await sleep(500);
    prices.push(created.data);
    log(`  ${tier.name} ${interval}: created ${created.data.id}`);
    return { price: created.data, created: true };
  };

  // One-time setup fee, charged only on the Monthly plan. No billing_cycle
  // means Paddle treats the price as a one-time charge.
  const ensureSetupPrice = async (tier, product, amount) => {
    const existing = prices.find(
      (price) =>
        price.product_id === product.id &&
        !price.billing_cycle &&
        price.unit_price?.amount === String(amount) &&
        price.unit_price?.currency_code === currencyCode
    );
    if (existing) {
      log(`  ${tier.name} setup: reused ${existing.id}`);
      return { price: existing, created: false };
    }

    const created = await api('/prices', {
      method: 'POST',
      body: {
        description: `${tier.name} setup fee`,
        product_id: product.id,
        unit_price: { amount: String(amount), currency_code: currencyCode },
        quantity: { minimum: 1, maximum: 1 },
        tax_mode: 'account_setting',
      },
    });
    await sleep(500);
    prices.push(created.data);
    log(`  ${tier.name} setup: created ${created.data.id}`);
    return { price: created.data, created: true };
  };

  for (const tier of TIERS) {
    const product = await ensureProduct(tier);
    const month = await ensurePrice(tier, product, 'month', tier.monthly);
    const year = await ensurePrice(tier, product, 'year', tier.yearly);
    const setup = await ensureSetupPrice(tier, product, tier.setup);

    report.catalog[tier.envKey] = {
      productId: product.id,
      productName: product.name,
      month: {
        id: month.price.id,
        amount: month.price.unit_price?.amount,
        created: month.created,
      },
      year: {
        id: year.price.id,
        amount: year.price.unit_price?.amount,
        created: year.created,
      },
      setup: {
        id: setup.price.id,
        amount: setup.price.unit_price?.amount,
        created: setup.created,
      },
    };
  }

  // ---------------------------------------------------------------------
  // 3. Client-side token.
  // ---------------------------------------------------------------------
  log('4/5 Ensuring client-side token');
  let envText = '';
  try {
    envText = await readFile(ENV_PATH, 'utf8');
  } catch {
    envText = '';
  }

  const existingToken = envText
    .match(/^VITE_PADDLE_CLIENT_TOKEN=(.+)$/m)?.[1]
    ?.trim();
  let clientToken = existingToken?.startsWith('test_') ? existingToken : null;
  let clientTokenCreated = false;

  if (!clientToken) {
    const created = await api('/client-tokens', {
      method: 'POST',
      body: { name: 'Taha Acts portfolio (sandbox)' },
    });
    await sleep(500);
    clientToken = created.data.token;
    clientTokenCreated = true;
    log('  client token: created');
  } else {
    log('  client token: reused from .env');
  }

  report.clientToken = {
    created: clientTokenCreated,
    reused: Boolean(existingToken?.startsWith('test_')),
  };

  // ---------------------------------------------------------------------
  // 4. Default payment link.
  // ---------------------------------------------------------------------
  log('5/5 Setting default payment link');
  let checkoutUrlUpdate;
  let checkoutUrlFallbackUsed = false;

  if (checkoutUrl?.data?.default_url === CHECKOUT_URL) {
    checkoutUrlUpdate = { ok: true, skipped: true, data: checkoutUrl.data };
    log('  already set');
  } else {
    checkoutUrlUpdate = await tryPatch('/settings/checkout-url', {
      default_url: CHECKOUT_URL,
    });

    // Some validators reject URL fragments; retry with the bare domain.
    if (!checkoutUrlUpdate.ok) {
      const fallback = await tryPatch('/settings/checkout-url', {
        default_url: 'https://www.tahaacts.com/',
      });
      if (fallback.ok) {
        checkoutUrlUpdate = fallback;
        checkoutUrlFallbackUsed = true;
      }
    }

    log(
      checkoutUrlUpdate.ok
        ? `  ${checkoutUrlFallbackUsed ? 'set (bare domain fallback)' : 'set'}`
        : `  failed (${checkoutUrlUpdate.status})`
    );
  }

  if (!checkoutUrlUpdate.ok) {
    report.warnings.push(
      `Could not set the default payment link automatically (${checkoutUrlUpdate.status ?? 'error'}). Set it under Paddle > Checkout > Checkout settings to ${CHECKOUT_URL}.`
    );
  }
  report.checkoutUrlUpdate = checkoutUrlUpdate;
  report.checkoutUrlFallbackUsed = checkoutUrlFallbackUsed;

  // ---------------------------------------------------------------------
  // 5. Write .env (merge, never clobber unrelated keys).
  // ---------------------------------------------------------------------
  const updates = {
    VITE_PADDLE_ENV: 'sandbox',
    VITE_PADDLE_CLIENT_TOKEN: clientToken,
    VITE_PADDLE_PRICE_STARTER_MONTH: report.catalog.STARTER.month.id,
    VITE_PADDLE_PRICE_STARTER_YEAR: report.catalog.STARTER.year.id,
    VITE_PADDLE_PRICE_STARTER_SETUP: report.catalog.STARTER.setup.id,
    VITE_PADDLE_PRICE_GROWTH_MONTH: report.catalog.GROWTH.month.id,
    VITE_PADDLE_PRICE_GROWTH_YEAR: report.catalog.GROWTH.year.id,
    VITE_PADDLE_PRICE_GROWTH_SETUP: report.catalog.GROWTH.setup.id,
    VITE_PADDLE_PRICE_PRO_MONTH: report.catalog.PRO.month.id,
    VITE_PADDLE_PRICE_PRO_YEAR: report.catalog.PRO.year.id,
    VITE_PADDLE_PRICE_PRO_SETUP: report.catalog.PRO.setup.id,
  };

  const seen = new Set();
  const lines = envText.split(/\r?\n/).map((line) => {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=/);
    if (match && updates[match[1]] !== undefined) {
      seen.add(match[1]);
      return `${match[1]}=${updates[match[1]]}`;
    }
    return line;
  });

  for (const [key, value] of Object.entries(updates)) {
    if (!seen.has(key)) lines.push(`${key}=${value}`);
  }

  while (lines.length && lines[lines.length - 1] === '') lines.pop();
  await writeFile(ENV_PATH, `${lines.join('\n')}\n`, 'utf8');
  await writeFile(REPORT_PATH, JSON.stringify(report, null, 2), 'utf8');

  // ---------------------------------------------------------------------
  // 6. Console summary (no secrets).
  // ---------------------------------------------------------------------
  const summary = {
    currencyCode,
    products: Object.fromEntries(
      Object.entries(report.catalog).map(([key, value]) => [
        key,
        {
          productId: value.productId,
          month: value.month.id,
          year: value.year.id,
          setup: value.setup.id,
        },
      ])
    ),
    clientToken: clientTokenCreated
      ? 'created and written to .env'
      : 'reused from .env',
    checkoutUrlSet: checkoutUrlUpdate.ok && !checkoutUrlUpdate.skipped,
    checkoutUrlAlreadySet: Boolean(checkoutUrlUpdate.skipped),
    warnings: report.warnings,
    report: REPORT_PATH,
  };

  log('Done');
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((error) => {
  console.error(`[paddle-setup] FAILED: ${error.message}`);
  if (error.body) {
    console.error(JSON.stringify(error.body, null, 2));
  }
  process.exitCode = 1;
});
