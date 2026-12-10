import { siteContent } from './siteContent';

/**
 * Simple tier model used by the packages UI and enquiry routing.
 * "6-month" is the commitment/discount tier label used in the UI; pricing
 * shown is the monthly rate (invoices are sent personally after consultation).
 *
 * @typedef {Object} Tier
 * @property {'starter' | 'growth' | 'pro'} id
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