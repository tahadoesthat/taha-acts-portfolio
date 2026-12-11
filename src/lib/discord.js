/**
 * Sends website enquiries to Discord via incoming webhooks.
 *
 * Each package routes to its own Discord channel webhook.
 *
 * SECURITY NOTE: These webhook URLs are hardcoded in the client bundle.
 * Anyone who inspects the bundle can extract them and send messages to your
 * Discord channels. Replace with a backend endpoint before relying on this as
 * an abuse-resistant channel.
 */

import { getPackageLabel } from '../data/pricingTiers';

const WEBHOOKS = {
  starter:
    'https://discord.com/api/webhooks/1580624952888000522/jZeMsXMxjbY6SdbVwUmUNkZPhLGvfsqo0kUkNF-KcJzPfdKskZNfKkuvVDvSCwXLUiXN',
  growth:
    'https://discord.com/api/webhooks/1580625256077598782/45EoPqoylr4vnbQ7_fLc_gZ_iIGaBIUGq1jQ-TvWTOmqw5RvZZyZpak8BoaZZrxPoKJf',
  pro:
    'https://discord.com/api/webhooks/1580625453238980628/Adg6mavTjuAhb7h4mjzt5YcElklOb8ppNFggQSnFOO9rjVVP8A2DhAe131rNFNvoIEcf',
  enterprise:
    'https://discord.com/api/webhooks/1580625684060049548/KoE4wgiyUimpv9xUlh2VGMAdvk-rkFmHkmXPwmf9NFgO9qpH5bnLIK2Xums5Cgjg53N4',
};

const WEBHOOK_BY_ID = {
  starter: WEBHOOKS.starter,
  growth: WEBHOOKS.growth,
  pro: WEBHOOKS.pro,
  enterprise: WEBHOOKS.enterprise,
};

/**
 * Resolve a channel by package id, falling back to the legacy label matching
 * used before package ids were introduced.
 *
 * @param {{ packageId?: string, packageName?: string }} [form]
 * @returns {string | null}
 */
function resolveWebhook(form = {}) {
  const id = String(form.packageId ?? '').toLowerCase();
  if (WEBHOOK_BY_ID[id]) return WEBHOOK_BY_ID[id];

  const value = String(form.packageName ?? form.packageId ?? '').toLowerCase();
  if (value.includes('starter')) return WEBHOOKS.starter;
  if (value.includes('growth')) return WEBHOOKS.growth;
  if (value.includes('enterprise')) return WEBHOOKS.enterprise;
  if (value.includes('pro')) return WEBHOOKS.pro;
  return null;
}

const EMPTY_FIELD = 'Not provided';

const toField = (name, value) => {
  const text = String(value ?? '').trim();
  return {
    name,
    value: text ? text.slice(0, 1024) : EMPTY_FIELD,
    inline: false,
  };
};

const REQUEST_TIMEOUT_MS = 10_000;
const MAX_ATTEMPTS = 3;
const BASE_RETRY_DELAY_MS = 800;
const MAX_RETRY_DELAY_MS = 5_000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function readRetryAfterMs(response) {
  const header = response.headers.get('retry-after');
  if (header) {
    const seconds = Number(header);
    if (Number.isFinite(seconds)) {
      return Math.min(Math.max(seconds, 0) * 1000, MAX_RETRY_DELAY_MS);
    }
  }

  const body = await response
    .clone()
    .json()
    .catch(() => null);
  const seconds = Number(body?.retry_after);
  if (Number.isFinite(seconds)) {
    return Math.min(Math.max(seconds, 0) * 1000, MAX_RETRY_DELAY_MS);
  }

  return null;
}

/**
 * POST to Discord with a hard timeout, bounded retries for rate limits and
 * transient server/network failures.
 *
 * @param {string} webhookUrl
 * @param {object} payload
 */
async function postWithRetry(webhookUrl, payload) {
  let lastError;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (res.ok) return;

      if (res.status === 429) {
        const retryAfterMs =
          (await readRetryAfterMs(res)) ?? BASE_RETRY_DELAY_MS * attempt;
        if (attempt < MAX_ATTEMPTS) {
          await sleep(retryAfterMs);
          continue;
        }
        throw new Error(
          'Discord is rate limiting enquiries right now. Please try again in a minute.'
        );
      }

      if (res.status >= 500 && attempt < MAX_ATTEMPTS) {
        await sleep(
          Math.min(BASE_RETRY_DELAY_MS * 2 ** (attempt - 1), MAX_RETRY_DELAY_MS)
        );
        continue;
      }

      const detail = await res.text().catch(() => '');
      throw new Error(`Discord webhook failed (${res.status}): ${detail}`);
    } catch (error) {
      lastError = error;

      if (error?.name === 'AbortError') {
        if (attempt < MAX_ATTEMPTS) continue;
        throw new Error(
          'The enquiry request timed out. Please check your connection and try again.'
        );
      }

      // `fetch` rejects with a TypeError for network/CORS failures.
      if (error instanceof TypeError && attempt < MAX_ATTEMPTS) {
        await sleep(
          Math.min(BASE_RETRY_DELAY_MS * 2 ** (attempt - 1), MAX_RETRY_DELAY_MS)
        );
        continue;
      }

      throw error;
    } finally {
      clearTimeout(timeout);
    }
  }

  throw lastError ?? new Error('Could not send the enquiry.');
}

/**
 * @param {{
 *   name: string,
 *   contact: string,
 *   businessName?: string,
 *   packageId?: string,
 *   packageName?: string,
 *   packageLabel?: string,
 *   message: string,
 * }} form
 */
export async function sendQuery(form) {
  const webhookUrl = resolveWebhook(form);
  if (!webhookUrl) {
    throw new Error('No enquiry channel is configured for the selected package.');
  }

  const packageLabel =
    form.packageLabel ||
    getPackageLabel(form.packageId) ||
    form.packageName ||
    '';

  const payload = {
    username: 'Taha Acts Website',
    allowed_mentions: { parse: [] },
    embeds: [
      {
        title: 'New Website Enquiry',
        color: 0x06b6d4,
        fields: [
          toField('Name', form.name),
          toField('Contact', form.contact),
          toField('Business', form.businessName),
          toField('Package', packageLabel),
          toField('Message', form.message),
        ],
        footer: { text: 'tahaacts.com enquiry form' },
        timestamp: new Date().toISOString(),
      },
    ],
  };

  await postWithRetry(webhookUrl, payload);
}
