import type { APIGatewayProxyEvent, APIGatewayProxyResult, Context } from 'aws-lambda';

/**
 * Taha Acts enquiry handler.
 *
 * Receives contact-form submissions from the frontend and forwards them to
 * the appropriate Discord channel webhook.
 *
 * SECURITY: Discord webhook URLs live ONLY in this server-side function.
 * They are never sent to the browser. The frontend calls this function's
 * URL (configured via VITE_ENQUIRY_ENDPOINT).
 */

const WEBHOOKS: Record<string, string> = {
  starter:
    'https://discord.com/api/webhooks/1580624952888000522/jZeMsXMxjbY6SdbVwUmUNkZPhLGvfsqo0kUkNF-KcJzPfdKskZNfKkuvVDvSCwXLUiXN',
  growth:
    'https://discord.com/api/webhooks/1580625256077598782/45EoPqoylr4vnbQ7_fLc_gZ_iIGaBIUGq1jQ-TvWTOmqw5RvZZyZpak8BoaZZrxPoKJf',
  pro:
    'https://discord.com/api/webhooks/1580625453238980628/Adg6mavTjuAhb7h4mjzt5YcElklOb8ppNFggQSnFOO9rjVVP8A2DhAe131rNFNvoIEcf',
  enterprise:
    'https://discord.com/api/webhooks/1580625684060049548/KoE4wgiyUimpv9xUlh2VGMAdvk-rkFmHkmXPwmf9NFgO9qpH5bnLIK2Xums5Cgjg53N4',
};

function resolveWebhook(packageName = ''): string | null {
  const value = String(packageName).toLowerCase();
  if (value.includes('starter')) return WEBHOOKS.starter;
  if (value.includes('growth')) return WEBHOOKS.growth;
  if (value.includes('pro')) return WEBHOOKS.pro;
  if (value.includes('enterprise')) return WEBHOOKS.enterprise;
  return null;
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };
}

export const handler = async (
  event: APIGatewayProxyEvent,
  _context: Context,
): Promise<APIGatewayProxyResult> => {
  // Handle CORS preflight
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 204,
      headers: corsHeaders(),
      body: '',
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: corsHeaders(),
      body: JSON.stringify({ error: 'Method not allowed. Use POST.' }),
    };
  }

  let body: { source?: string; timestamp?: string; fields?: Array<{ name: string; value: string; inline?: boolean }> };
  try {
    body = JSON.parse(event.body ?? '{}');
  } catch {
    return {
      statusCode: 400,
      headers: corsHeaders(),
      body: JSON.stringify({ error: 'Invalid JSON body.' }),
    };
  }

  const fields = body.fields ?? [];
  const getField = (name: string) => {
    const f = fields.find((field) => field.name === name);
    return f ? f.value : '';
  };

  const packageName = getField('Package');
  const webhookUrl = resolveWebhook(packageName);
  if (!webhookUrl) {
    return {
      statusCode: 400,
      headers: corsHeaders(),
      body: JSON.stringify({ error: 'No enquiry channel configured for the selected package.' }),
    };
  }

  const fieldToValue = (name: string) => {
    const v = getField(name);
    return v ? v.slice(0, 1024) : '—';
  };

  const payload = {
    username: 'Taha Acts Website',
    allowed_mentions: { parse: [] },
    embeds: [
      {
        title: 'New Website Enquiry',
        color: 0x06b6d4,
        fields: [
          { name: 'Name', value: fieldToValue('Name'), inline: false },
          { name: 'Contact', value: fieldToValue('Contact'), inline: false },
          { name: 'Business', value: fieldToValue('Business'), inline: false },
          { name: 'Package', value: fieldToValue('Package'), inline: false },
          { name: 'Message', value: fieldToValue('Message'), inline: false },
        ],
        footer: { text: 'tahaacts.com enquiry form' },
        timestamp: body.timestamp ?? new Date().toISOString(),
      },
    ],
  };

  try {
    const discordRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!discordRes.ok) {
      const detail = await discordRes.text().catch(() => '');
      return {
        statusCode: 502,
        headers: corsHeaders(),
        body: JSON.stringify({ error: `Discord webhook failed (${discordRes.status}): ${detail}` }),
      };
    }

    return {
      statusCode: 200,
      headers: { ...corsHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: true }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: corsHeaders(),
      body: JSON.stringify({ error: 'Failed to forward enquiry.' }),
    };
  }
};
