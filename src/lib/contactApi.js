export async function sendContactMessage(data, website = '') {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, website }),
      signal: controller.signal,
    });
    const result = await response.json().catch(() => null);

    if (!response.ok || result?.success !== true) {
      const error = new Error('Could not send the contact message.');
      error.status = response.status;
      throw error;
    }
  } finally {
    window.clearTimeout(timeout);
  }
}
