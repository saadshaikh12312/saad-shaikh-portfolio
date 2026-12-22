import { validateContactForm } from '../../src/utils/contactValidation.js';

const MAX_BODY_BYTES = 20 * 1024;
const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';

export const config = {
  path: '/api/contact',
  rateLimit: {
    windowLimit: 2,
    windowSize: 180,
    aggregateBy: ['ip', 'domain'],
  },
};

function json(body, status = 200, headers = {}) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', ...headers },
  });
}

export default async function portfolioContact(request) {
  if (request.method !== 'POST') {
    return json({ error: 'Use POST to send a contact message.' }, 405, { Allow: 'POST' });
  }

  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return json({ error: 'Submit the message from the portfolio.' }, 403);
  }

  const contentType = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/json') {
    return json({ error: 'Send the request as application/json.' }, 415);
  }
  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) {
    return json({ error: 'The contact request is too large.' }, 413);
  }

  let payload;
  try {
    const body = await request.arrayBuffer();
    if (body.byteLength > MAX_BODY_BYTES) {
      return json({ error: 'The contact request is too large.' }, 413);
    }
    payload = JSON.parse(new TextDecoder().decode(body));
  } catch {
    return json({ error: 'Send valid JSON.' }, 400);
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload) ||
      (payload.website !== undefined && payload.website !== '')) {
    return json({ error: 'The contact request is invalid.' }, 400);
  }

  const { data, errors } = validateContactForm(payload);
  if (Object.keys(errors).length) {
    return json({ error: 'Check the contact form fields.', fields: errors }, 400);
  }

  const serviceId = process.env.PORTFOLIO_EMAILJS_SERVICE_ID?.trim();
  const templateId = process.env.PORTFOLIO_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = process.env.PORTFOLIO_EMAILJS_PUBLIC_KEY?.trim();
  const privateKey = process.env.PORTFOLIO_EMAILJS_PRIVATE_KEY?.trim();
  if (!serviceId || !templateId || !publicKey || !privateKey) {
    return json({ error: 'The contact form is temporarily unavailable.' }, 503);
  }

  try {
    const response = await fetch(EMAILJS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        accessToken: privateKey,
        template_params: data,
      }),
      signal: AbortSignal.timeout(10000),
    });
    await response.text();

    if (response.status === 429) {
      return json({ error: 'Too many messages. Please try again later.' }, 429, { 'Retry-After': '60' });
    }
    if (!response.ok) {
      return json({ error: 'Could not send your message right now.' }, 502);
    }
    return json({ success: true });
  } catch {
    return json({ error: 'Could not send your message right now.' }, 502);
  }
}
