/**
 * Client-side route resolution.
 *
 * Kept free of React and DOM APIs so it can be unit tested with `node --test`.
 */

export const PATH_ALIASES = Object.freeze({
  '/privacy': '/privacy-policy',
  '/refund': '/refund-policy',
  '/refunds': '/refund-policy',
  '/terms': '/terms-of-service',
  '/cookies': '/cookie-policy',
  '/cookie': '/cookie-policy',
  '/checkout': '/',
  '/welcome': '/',
});

export const LEGAL_ROUTES = Object.freeze({
  '/privacy-policy': 'privacy',
  '/refund-policy': 'refund',
  '/terms-of-service': 'terms',
  '/cookie-policy': 'cookie',
});

/**
 * Strip trailing slashes and apply known path aliases.
 * @param {string} pathname
 * @returns {string}
 */
export function normalizePathname(pathname) {
  const trimmed = String(pathname ?? '/').replace(/\/+$/, '') || '/';
  return PATH_ALIASES[trimmed] ?? trimmed;
}

/**
 * @param {string} pathname
 * @returns {{ type: 'home' | 'legal' | 'notFound', pathname: string, redirect: boolean, key?: string }}
 */
export function resolveRoute(pathname) {
  const raw = String(pathname ?? '/');
  const normalized = normalizePathname(raw);

  if (LEGAL_ROUTES[normalized]) {
    return {
      type: 'legal',
      key: LEGAL_ROUTES[normalized],
      pathname: normalized,
      redirect: normalized !== raw,
    };
  }

  if (normalized === '/') {
    return { type: 'home', pathname: normalized, redirect: normalized !== raw };
  }

  return { type: 'notFound', pathname: normalized, redirect: normalized !== raw };
}
