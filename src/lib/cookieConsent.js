/**
 * Cookie consent storage.
 *
 * Bump COOKIE_CONSENT_VERSION whenever a new optional cookie category or
 * provider is introduced, so visitors are asked again before those cookies
 * are set.
 */
export const COOKIE_CONSENT_KEY = 'taha-acts:cookie-consent';
export const COOKIE_CONSENT_VERSION = 1;
export const OPEN_COOKIE_SETTINGS_EVENT = 'taha-acts:open-cookie-settings';
export const COOKIE_CONSENT_CHANGED_EVENT = 'taha-acts:cookie-consent-changed';

export const defaultCookiePreferences = Object.freeze({
  necessary: true,
  analytics: false,
  marketing: false,
});

export function readCookieConsent() {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== COOKIE_CONSENT_VERSION) return null;

    return {
      version: parsed.version,
      updatedAt: parsed.updatedAt ?? null,
      preferences: {
        necessary: true,
        analytics: Boolean(parsed.preferences?.analytics),
        marketing: Boolean(parsed.preferences?.marketing),
      },
    };
  } catch {
    return null;
  }
}

export function saveCookieConsent(preferences) {
  if (typeof window === 'undefined') return null;

  const record = {
    version: COOKIE_CONSENT_VERSION,
    updatedAt: new Date().toISOString(),
    preferences: {
      necessary: true,
      analytics: Boolean(preferences?.analytics),
      marketing: Boolean(preferences?.marketing),
    },
  };

  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(record));
  } catch {
    // Storage can be unavailable in private mode or when the browser blocks it.
    // The banner still closes for this visit; the choice just will not persist.
  }

  window.dispatchEvent(
    new CustomEvent(COOKIE_CONSENT_CHANGED_EVENT, { detail: record })
  );

  return record;
}

export function hasCookieConsent(category) {
  if (category === 'necessary') return true;

  const stored = readCookieConsent();
  return Boolean(stored?.preferences?.[category]);
}

export function openCookieSettings() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
}
