// Sends website enquiries to a Discord channel via an incoming webhook.
//
// NOTE: Because this runs entirely in the browser, the webhook URL is public
// in the built bundle. Anyone can read it and post to the channel, so treat the
// webhook as low-trust (Discord's per-webhook rate limit is the only guard).
// For a hardened setup, proxy this request through a small serverless function.
const DISCORD_WEBHOOK_URL =
  'https://discord.com/api/webhooks/1579587955927031908/3woRGhbg4p69qTDzk9r6qG2fTzoJj2e_Z-fKSW_cK4uafoirdGFtfn6xwxxbtMXXvhkQ';

const MAX_FIELD_LENGTH = 1024;
const EMPTY_VALUE = '—';

function fieldValue(value) {
  const trimmed = (value || '').trim();
  if (!trimmed) return EMPTY_VALUE;
  return trimmed.length > MAX_FIELD_LENGTH
    ? `${trimmed.slice(0, MAX_FIELD_LENGTH - 1)}…`
    : trimmed;
}

export async function sendQuery({ name, contact, businessName, packageName, message }) {
  const payload = {
    username: 'Taha Acts — Website',
    // Never ping anyone from a public form.
    allowed_mentions: { parse: [] },
    embeds: [
      {
        title: '📩 New enquiry',
        color: 0x22d3ee,
        fields: [
          { name: 'Name', value: fieldValue(name), inline: true },
          { name: 'Contact', value: fieldValue(contact), inline: true },
          { name: 'Business', value: fieldValue(businessName), inline: true },
          { name: 'Package', value: fieldValue(packageName), inline: true },
          { name: 'Message', value: fieldValue(message), inline: false },
        ],
        timestamp: new Date().toISOString(),
      },
    ],
  };

  const res = await fetch(DISCORD_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Discord webhook failed (${res.status}): ${detail}`);
  }
}
