/**
 * Navigation metadata for the legal pages.
 *
 * Kept separate from `legalContent.jsx` so the footer (which renders these
 * links on every page) does not pull the full legal copy into the main bundle.
 */
export const legalNav = [
  { key: 'privacy', label: 'Privacy Policy', path: '/privacy-policy' },
  { key: 'refund', label: 'Refund Policy', path: '/refund-policy' },
  { key: 'terms', label: 'Terms of Service', path: '/terms-of-service' },
  { key: 'cookie', label: 'Cookie Policy', path: '/cookie-policy' },
];

export const legalPaths = Object.freeze(
  Object.fromEntries(legalNav.map((item) => [item.key, item.path]))
);
