export const CONTACT_FIELD_LIMITS = Object.freeze({
  name: 100,
  email: 254,
  subject: 150,
  message: 2000,
});

const FIELD_LABELS = {
  name: 'Your name',
  email: 'Email address',
  subject: 'Subject',
  message: 'Message',
};

/** Trim public form input and check it before sending it to EmailJS. */
export function validateContactForm(formData) {
  const data = {};
  const errors = {};

  for (const [field, limit] of Object.entries(CONTACT_FIELD_LIMITS)) {
    const raw = typeof formData[field] === 'string' ? formData[field] : '';
    const value = raw.trim();
    data[field] = value;

    if (!value) {
      errors[field] = `${FIELD_LABELS[field]} is required.`;
    } else if (raw.length > limit) {
      errors[field] = `${FIELD_LABELS[field]} must be ${limit} characters or fewer.`;
    }
  }

  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  return { data, errors };
}
