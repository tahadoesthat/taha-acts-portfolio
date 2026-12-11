/**
 * Sends website enquiries to Discord via incoming webhooks.
 *
 * Each package routes to its own Discord channel webhook.
 *
 * SECURITY NOTE: These webhook URLs are hardcoded in the client bundle.
 * Anyone who inspects the bundle can extract them and send messages to your
 * Discord channels. Replace with a backend endpoint (VITE_ENQUIRY_ENDPOINT)
 * before launching publicly if you want to prevent abuse.
 */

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

function resolveWebhook(packageName = '') {
  const value = String(packageName).toLowerCase();
  if (value.includes('starter')) return WEBHOOKS.starter;
  if (value.includes('growth')) return WEBHOOKS.growth;
  if (value.includes('pro')) return WEBHOOKS.pro;
  if (value.includes('enterprise')) return WEBHOOKS.enterprise;
  return null;
}

const toField = (name, value) => ({
  name,
  value: value?.trim() ? value.trim().slice(0, 1024) : '�',
  inline: false,
});

export async function sendQuery(form) {
  const webhookUrl = resolveWebhook(form.packageName);
  if (!webhookUrl) {
    throw new Error('No enquiry channel is configured for the selected package.');
  }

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
          toField('Package', form.packageName),
          toField('Message', form.message),
        ],
        footer: { text: 'tahaacts.com enquiry form' },
        timestamp: new Date().toISOString(),
      },
    ],
  };

  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Discord webhook failed (${res.status}): ${detail}`);
  }
}
