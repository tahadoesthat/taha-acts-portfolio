import { siteContent } from './siteContent';

/**
 * Simple tier model used by the packages UI and enquiry routing.
 * "6-month" is the commitment/discount tier label used in the UI; pricing
 * shown is the monthly rate (invoices are sent personally after consultation).
 *
 * This module is the single source of truth for package ids and labels. The
 * enquiry dropdown and Discord routing both consume it so a price change only
 * has to be made in `siteContent.packages.items` / `siteContent.enterprise`.
 *
 * @typedef {Object} Tier
 * @property {'starter' | 'growth' | 'pro' | 'enterprise'} id
 * @property {string} name
 * @property {string} description
 * @property {{ text: string, isPlus: boolean }[]} features
 * @property {boolean} featured
 * @property {string | null} popularBadge
 * @property {string} price
 * @property {string} setupPrice
 * @property {string} setupBadge
 * @property {string} ctaLabel
 * @property {string} packageLabel
 */

const { enterprise } = siteContent;

/** @type {Tier[]} */
export const pricingTiers = siteContent.packages.items.map((item) => ({
  id: item.id,
  name: item.name,
  description: item.tagline,
  features: item.features,
  featured: item.highlighted,
  popularBadge: item.popularBadge,
  price: item.price,
  setupPrice: item.setupPrice,
  setupBadge: item.setupBadge,
  ctaLabel: item.ctaLabel,
  packageLabel: `${item.name.charAt(0) + item.name.slice(1).toLowerCase()} (${item.price}${item.period})`,
}));

/** @type {Tier} */
export const enterpriseTier = {
  id: 'enterprise',
  name: enterprise.title,
  description: enterprise.description,
  features: [],
  featured: false,
  popularBadge: null,
  price: enterprise.price,
  setupPrice: '',
  setupBadge: '',
  ctaLabel: enterprise.ctaLabel,
  packageLabel: `${enterprise.title} (${enterprise.price})`,
};

/** @type {Tier[]} */
export const packageCatalog = [...pricingTiers, enterpriseTier];

/** Options for the enquiry form dropdown: `{ id, label }`. */
export const packageOptions = packageCatalog.map(({ id, packageLabel }) => ({
  id,
  label: packageLabel,
}));

export const defaultPackageId = 'growth';

/**
 * @param {string} packageId
 * @returns {string} Human-readable package label, or an empty string.
 */
export function getPackageLabel(packageId) {
  return packageCatalog.find((tier) => tier.id === packageId)?.packageLabel ?? '';
}
