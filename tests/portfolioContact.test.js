import assert from 'node:assert/strict';
import { test } from 'node:test';
import contact, { config } from '../netlify/functions/portfolio-contact.mjs';

const url = 'https://portfolio.example/api/contact';
const valid = { name: ' Alex ', email: 'alex@example.test', subject: ' Opportunity ', message: ' Hello Saad! ' };
const env = {
  PORTFOLIO_EMAILJS_SERVICE_ID: 'test-service',
  PORTFOLIO_EMAILJS_TEMPLATE_ID: 'test-template',
  PORTFOLIO_EMAILJS_PUBLIC_KEY: 'test-public',
  PORTFOLIO_EMAILJS_PRIVATE_KEY: 'test-private',
};

function post(payload, headers = {}) {
  return new Request(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(payload),
  });
}

function setTestEnv(t, values) {
  const original = Object.fromEntries(Object.keys(env).map(key => [key, process.env[key]]));
  t.after(() => {
    for (const [key, value] of Object.entries(original)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
  for (const key of Object.keys(env)) {
    if (values[key] === undefined) delete process.env[key];
    else process.env[key] = values[key];
  }
}

test('contact rejects unsupported, cross-site, oversized, invalid, and honeypot requests', async (t) => {
  setTestEnv(t, env);
  const fetch = t.mock.method(globalThis, 'fetch', async () => { throw new Error('Unexpected provider request'); });
  const get = await contact(new Request(url));
  assert.equal(get.status, 405);
  assert.equal(get.headers.get('allow'), 'POST');
  assert.equal((await contact(post(valid, { Origin: 'https://other.example' }))).status, 403);
  assert.equal((await contact(new Request(url, { method: 'POST', body: 'test' }))).status, 415);
  assert.equal((await contact(new Request(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{' }))).status, 400);
  assert.equal((await contact(post({ ...valid, message: 'x'.repeat(30_000) }))).status, 413);
  assert.equal((await contact(post(null))).status, 400);
  assert.equal((await contact(post({ ...valid, email: 'invalid' }))).status, 400);
  assert.equal((await contact(post({ ...valid, website: 'https://spam.example' }))).status, 400);
  assert.equal(fetch.mock.callCount(), 0);
});

test('contact requires all server-only credentials before contacting EmailJS', async (t) => {
  setTestEnv(t, { ...env, PORTFOLIO_EMAILJS_PRIVATE_KEY: undefined });
  const fetch = t.mock.method(globalThis, 'fetch', async () => { throw new Error('Unexpected provider request'); });
  assert.equal((await contact(post(valid))).status, 503);
  assert.equal(fetch.mock.callCount(), 0);
});

test('contact forwards only validated fields to the intended EmailJS template', async (t) => {
  setTestEnv(t, env);
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response('OK'));
  const response = await contact(post({ ...valid, website: '', to_email: 'other@example.test', accessToken: 'untrusted' }, { Origin: 'https://portfolio.example' }));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await response.json(), { success: true });
  assert.equal(fetch.mock.callCount(), 1);
  const [endpoint, options] = fetch.mock.calls[0].arguments;
  assert.equal(endpoint, 'https://api.emailjs.com/api/v1.0/email/send');
  assert.deepEqual(JSON.parse(options.body), {
    service_id: env.PORTFOLIO_EMAILJS_SERVICE_ID,
    template_id: env.PORTFOLIO_EMAILJS_TEMPLATE_ID,
    user_id: env.PORTFOLIO_EMAILJS_PUBLIC_KEY,
    accessToken: env.PORTFOLIO_EMAILJS_PRIVATE_KEY,
    template_params: { name: 'Alex', email: 'alex@example.test', subject: 'Opportunity', message: 'Hello Saad!' },
  });
});

test('contact maps provider failures to safe errors and never retries delivery automatically', async (t) => {
  setTestEnv(t, env);
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response('Private provider details', { status: 500 }));
  const response = await contact(post(valid));
  assert.equal(response.status, 502);
  assert.doesNotMatch(await response.text(), /Private provider details/);
  assert.equal(fetch.mock.callCount(), 1);
  fetch.mock.mockImplementation(async () => new Response('Provider quota', { status: 429 }));
  const limited = await contact(post(valid));
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get('retry-after'), '60');
  assert.equal(fetch.mock.callCount(), 2);
});

test('contact config applies the intended free-tier per-client rate limit', () => {
  assert.equal(config.path, '/api/contact');
  assert.deepEqual(config.rateLimit, {
    windowLimit: 2, windowSize: 180, aggregateBy: ['ip', 'domain'],
  });
});
