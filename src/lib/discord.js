/**
 * Sends website enquiries to the Taha Acts backend.
 *
 * The frontend never touches Discord webhooks. It POSTs this payload to
 * VITE_ENQUIRY_ENDPOINT (an Amplify serverless function at
 * amplify/functions/enquiry/function.ts), which forwards to the correct
 * Discord channel webhook server-side.
 *
 * In local development without VITE_ENQUIRY_ENDPOINT configured, the payload
 * is logged to the console so the form UI can still be tested.
 */

const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT;
const IS_DEV = import.meta.env.DEV;

const toField = (name, value) => ({
  name,
  value: value?.trim() ? value.trim().slice(0, 1024) : '—',
  inline: false,
});

export async function sendQuery(form) {
  const payload = {
    source: 'taha-acts-website',
    timestamp: new Date().toISOString(),
    fields: [
      toField('Name', form.name),
      toField('Contact', form.contact),
      toField('Business', form.businessName),
      toField('Package', form.packageName),
      toField('Message', form.message),
    ],
  };

  if (!ENDPOINT) {
    if (IS_DEV) {
      // eslint-disable-next-line no-console
      console.warn(
        'VITE_ENQUIRY_ENDPOINT not set — logging enquiry to console instead. '
        + 'Configure it to forward submissions to Discord.',
      );
      // eslint-disable-next-line no-console
      console.log('Enquiry payload:', payload);
      return true;
    }
    throw new Error(
      'Enquiry endpoint is not configured. Set VITE_ENQUIRY_ENDPOINT to your '
      + 'Amplify function URL (amplify/functions/enquiry) before submitting.',
    );
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Enquiry endpoint failed (${res.status}): ${detail}`);
  }

  return res.ok;
}
