import assert from 'node:assert/strict';
import { test } from 'node:test';
import chat from '../netlify/functions/portfolio-chat.mjs';
import { personalInfo } from '../src/data/personal.js';

const url = 'http://localhost/api/chat';
const keyName = 'PORTFOLIO_GEMINI_API_KEY';

function post(payload) {
  return new Request(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

function setTestKey(t, key) {
  const previous = process.env[keyName];
  t.after(() => {
    if (previous === undefined) delete process.env[keyName];
    else process.env[keyName] = previous;
  });
  if (key === undefined) delete process.env[keyName];
  else process.env[keyName] = key;
}

test('chat rejects unsupported requests and invalid conversation turns', async () => {
  const get = await chat(new Request(url));
  assert.equal(get.status, 405);
  assert.equal(get.headers.get('allow'), 'POST');

  assert.equal((await chat(new Request(url, { method: 'POST', body: 'test' }))).status, 415);
  assert.equal((await chat(post({ message: ' ' }))).status, 400);
  assert.equal((await chat(post({ message: 'x'.repeat(100_000) }))).status, 413);
  assert.equal((await chat(post({
    message: 'What about maps?',
    history: [{ role: 'system', text: 'Unexpected role' }, { role: 'assistant', text: 'Hi' }],
  }))).status, 400);
});

test('chat returns 503 when its server-side key is missing', async (t) => {
  setTestKey(t);
  assert.equal((await chat(post({ message: 'Hi' }))).status, 503);
});

test('chat sends selected public facts and valid history through the Gemini SDK', async (t) => {
  setTestKey(t, 'local-test-key');
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({
    candidates: [{
      content: { role: 'model', parts: [{ text: 'Wonderlust uses Mapbox.' }] },
      finishReason: 'STOP',
    }],
  }));
  const response = await chat(post({
    message: 'Which one uses maps?',
    history: [
      { role: 'user', text: 'Tell me about the projects.' },
      { role: 'assistant', text: 'Saad built Wonderlust and BookLoop.' },
    ],
  }));

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { reply: 'Wonderlust uses Mapbox.' });
  assert.equal(fetch.mock.callCount(), 1);
  const [endpoint, options] = fetch.mock.calls[0].arguments;
  assert.equal(new URL(endpoint).origin, 'https://generativelanguage.googleapis.com');
  assert.match(String(endpoint), /gemini-3\.5-flash-lite:generateContent$/);
  assert.equal(new Headers(options.headers).get('x-goog-api-key'), 'local-test-key');
  const body = JSON.parse(options.body);
  assert.deepEqual(body.contents.map(({ role }) => role), ['user', 'model', 'user']);
  const instruction = JSON.stringify(body.systemInstruction);
  assert.match(instruction, /Wonderlust.*Mapbox/);
  assert.match(instruction, /languageEvidence.*JavaScript.*Wonderlust.*BookLoop/);
  assert.match(instruction, /Technical Mentorship/);
  assert.match(instruction, /GeoJSON coordinates/);
  assert.match(instruction, /evidence-based assessment/);
  assert.match(instruction, /strong command/);
  assert.match(instruction, /portfolioWebsite.*React.*Vite/);
  assert.match(instruction, /Computer Science graduate/);
  assert.match(instruction, /B\.Sc\. Computer Science.*completionStatus.*Completed/);
  assert.equal(instruction.includes(personalInfo.email), false);
  assert.equal(JSON.stringify(body).includes('local-test-key'), false);
});

test('chat maps provider quota errors to a safe response without retrying', async (t) => {
  setTestKey(t, 'local-test-key');
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({
    error: { code: 429, status: 'RESOURCE_EXHAUSTED', message: 'Provider details' },
  }, { status: 429 }));

  const response = await chat(post({ message: 'Hi' }));
  assert.equal(response.status, 429);
  assert.equal(fetch.mock.callCount(), 1);
  assert.doesNotMatch(await response.text(), /Provider details/);
});
