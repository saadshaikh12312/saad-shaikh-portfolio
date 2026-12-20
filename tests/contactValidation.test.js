import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CONTACT_FIELD_LIMITS, validateContactForm } from '../src/utils/contactValidation.js';

const valid = {
  name: 'Alex Henderson',
  email: 'alex@example.com',
  subject: 'Portfolio inquiry',
  message: 'Hello! I would like to discuss an opportunity.',
};

test('trims a valid message and preserves its internal line breaks', () => {
  const { data, errors } = validateContactForm({
    ...valid,
    name: '  Alex Henderson  ',
    email: ' alex@example.com ',
    message: '  Hello!\nI would like to connect.  ',
  });
  assert.deepEqual(errors, {});
  assert.equal(data.name, 'Alex Henderson');
  assert.equal(data.email, 'alex@example.com');
  assert.equal(data.message, 'Hello!\nI would like to connect.');
});

test('rejects missing and whitespace-only fields', () => {
  const { errors } = validateContactForm({ name: '  ', email: '', subject: null });
  assert.deepEqual(Object.keys(errors), ['name', 'email', 'subject', 'message']);
});

test('rejects invalid email addresses', () => {
  for (const email of ['alex', 'alex@', 'alex @example.com', 'alex@@example.com']) {
    assert.ok(validateContactForm({ ...valid, email }).errors.email);
  }
});

test('rejects oversized inputs', () => {
  for (const [field, maxLength] of Object.entries(CONTACT_FIELD_LIMITS)) {
    const data = { ...valid, [field]: 'a'.repeat(maxLength + 1) };
    assert.match(validateContactForm(data).errors[field], new RegExp(String(maxLength)));
  }
});

test('accepts a message at the maximum length', () => {
  assert.deepEqual(validateContactForm({
    ...valid,
    message: 'a'.repeat(CONTACT_FIELD_LIMITS.message),
  }).errors, {});
});
