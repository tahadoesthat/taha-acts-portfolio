import { siteContent } from './siteContent';

/**
 * Paddle price IDs live in env vars so the sandbox and live catalogues can
 * differ without code changes. They are public identifiers, not secrets.
 *
 * @type {Record<string, { month: string | undefined, year: string | undefined }>}
 */
const priceIds = {
  starter: {
    month: import.meta.env.VITE_PADDLE_PRICE_STARTER_MONTH,
    year: import.meta.env.VITE_PADDLE_PRICE_STARTER_YEAR,
    setup: import.meta.env.VITE_PADDLE_PRICE_STARTER_SETUP,
  },
  growth: {
    month: import.meta.env.VITE_PADDLE_PRICE_GROWTH_MONTH,
    year: import.meta.env.VITE_PADDLE_PRICE_GROWTH_YEAR,
    setup: import.meta.env.VITE_PADDLE_PRICE_GROWTH_SETUP,
  },
  pro: {
    month: import.meta.env.VITE_PADDLE_PRICE_PRO_MONTH,
    year: import.meta.env.VITE_PADDLE_PRICE_PRO_YEAR,
    setup: import.meta.env.VITE_PADDLE_PRICE_PRO_SETUP,
  },
};

/**
 * Edit tier copy and features in `src/data/siteContent.js` (`packages.items`).
 * Add or rename a tier by adding an entry here and in `priceIds` above.
 *
 * @typedef {Object} Tier
 * @property {'starter' | 'growth' | 'pro'} id
 * @property {string} name
 * @property {string} description
 * @property {{ text: string, isPlus: boolean }[]} features
 * @property {boolean} featured
 * @property {string | null} popularBadge
 * @property {string} setupPrice
 * @property {string} setupBadge
 * @property {{ month: string, year: string, setup: string }} priceId
 */

/** @type {Tier[]} */
export const pricingTiers = siteContent.packages.items.map((item) => ({
  id: item.id,
  name: item.name,
  description: item.tagline,
  features: item.features,
  featured: item.highlighted,
  popularBadge: item.popularBadge,
  setupPrice: item.setupPrice,
  setupBadge: item.setupBadge,
  priceId: priceIds[item.id] ?? { month: '', year: '', setup: '' },
}));

/** Names of every price env var that is missing or blank. */
export function missingPriceEnvVars() {
  const missing = [];

  for (const [tierId, ids] of Object.entries(priceIds)) {
    for (const cycle of ['month', 'year', 'setup']) {
      if (!ids[cycle] || !String(ids[cycle]).trim()) {
        missing.push(
          `VITE_PADDLE_PRICE_${tierId.toUpperCase()}_${cycle.toUpperCase()}`
        );
      }
    }
  }

  return missing;
}

/** Price preview line items for every tier and billing cycle. */
export function allPriceItems() {
  return pricingTiers
    .flatMap((tier) => [
      { priceId: tier.priceId.month, quantity: 1 },
      { priceId: tier.priceId.year, quantity: 1 },
      { priceId: tier.priceId.setup, quantity: 1 },
    ])
    .filter((item) => Boolean(item.priceId && String(item.priceId).trim()));
}
