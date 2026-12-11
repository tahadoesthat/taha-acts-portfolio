/**
 * Enquiry validation and lightweight abuse heuristics.
 *
 * These checks improve UX and stop naive bots, but they run in the browser and
 * can be bypassed. Real abuse protection belongs on the server that receives
 * the submission.
 */

export const ENQUIRY_LIMITS = Object.freeze({
  name: 80,
  contact: 120,
  businessName: 120,
  message: 1000,
});

export const MIN_MESSAGE_LENGTH = 8;
export const HONEYPOT_FIELD = 'companyWebsite';
export const MIN_FILL_TIME_MS = 1500;
export const SUBMIT_COOLDOWN_MS = 30_000;
export const LAST_SUBMIT_KEY = 'taha-acts:last-enquiry-at';

/**
 * Trim every text field and normalise unknown values to strings.
 * @param {Record<string, unknown>} [values]
 */
export function normalizeEnquiry(values = {}) {
  return {
    name: String(values.name ?? '').trim(),
    contact: String(values.contact ?? '').trim(),
    businessName: String(values.businessName ?? '').trim(),
    packageId: String(values.packageId ?? '').trim(),
    message: String(values.message ?? '').trim(),
  };
}

/**
 * @param {Record<string, unknown>} [values]
 * @param {string[]} [validPackageIds]
 * @returns {Record<string, string>}
 */
export function validateEnquiry(values = {}, validPackageIds = []) {
  const data = normalizeEnquiry(values);
  const errors = {};

  if (!data.name) {
    errors.name = 'Please enter your name.';
  } else if (data.name.length > ENQUIRY_LIMITS.name) {
    errors.name = `Please keep your name under ${ENQUIRY_LIMITS.name} characters.`;
  }

  if (!data.contact) {
    errors.contact = 'Please enter a number or email so we can reach you.';
  } else if (data.contact.length > ENQUIRY_LIMITS.contact) {
    errors.contact = `Please keep your contact details under ${ENQUIRY_LIMITS.contact} characters.`;
  }

  if (data.businessName.length > ENQUIRY_LIMITS.businessName) {
    errors.businessName = `Please keep your business name under ${ENQUIRY_LIMITS.businessName} characters.`;
  }

  if (!data.packageId) {
    errors.packageId = 'Please select a package.';
  } else if (
    validPackageIds.length > 0 &&
    !validPackageIds.includes(data.packageId)
  ) {
    errors.packageId = 'Please choose one of the available packages.';
  }

  if (!data.message) {
    errors.message = 'Please tell us a little about your business.';
  } else if (data.message.length < MIN_MESSAGE_LENGTH) {
    errors.message = `Please share a short note (at least ${MIN_MESSAGE_LENGTH} characters).`;
  } else if (data.message.length > ENQUIRY_LIMITS.message) {
    errors.message = `Please keep your message under ${ENQUIRY_LIMITS.message} characters.`;
  }

  return errors;
}

/** @param {Record<string, unknown>} [values] */
export function isHoneypotTripped(values = {}) {
  return Boolean(String(values[HONEYPOT_FIELD] ?? '').trim());
}

/** @param {number} elapsedMs */
export function isFilledTooQuickly(elapsedMs) {
  return Number(elapsedMs) < MIN_FILL_TIME_MS;
}

/**
 * Milliseconds left before another enquiry may be sent from this browser.
 * @param {number} lastSubmittedAt
 * @param {number} [now]
 */
export function getCooldownRemaining(lastSubmittedAt, now = Date.now()) {
  const last = Number(lastSubmittedAt);
  if (!Number.isFinite(last) || last <= 0) return 0;
  return Math.max(0, SUBMIT_COOLDOWN_MS - (Number(now) - last));
}
