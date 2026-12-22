import { GoogleGenAI } from '@google/genai';
import { systemInstruction } from '../portfolio-chat-context.mjs';

const MODEL = 'gemini-3.5-flash-lite';
const MAX_MESSAGE_LENGTH = 1000;
const MAX_REPLY_LENGTH = 4000;
const MAX_HISTORY_MESSAGES = 6;
const MAX_BODY_BYTES = 96 * 1024;

export const config = {
  path: '/api/chat',
  rateLimit: {
    windowLimit: 6,
    windowSize: 60,
    aggregateBy: ['ip', 'domain'],
  },
};

function json(body, status = 200, headers = {}) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', ...headers },
  });
}

function isValidText(value, maxLength = MAX_MESSAGE_LENGTH) {
  return typeof value === 'string' &&
    value.length <= maxLength &&
    value.trim().length > 0;
}

function isValidHistory(history) {
  return Array.isArray(history) &&
    history.length <= MAX_HISTORY_MESSAGES &&
    history.length % 2 === 0 &&
    history.every((turn, index) =>
      index % 2 === 0
        ? turn?.role === 'user' && isValidText(turn.text)
        : turn?.role === 'assistant' && isValidText(turn.text, MAX_REPLY_LENGTH)
    );
}

export default async function portfolioChat(request) {
  if (request.method !== 'POST') {
    return json({ error: 'Use POST to send a chat message.' }, 405, { Allow: 'POST' });
  }

  const contentType = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/json') {
    return json({ error: 'Send the request as application/json.' }, 415);
  }

  let payload;
  try {
    const body = await request.arrayBuffer();
    if (body.byteLength > MAX_BODY_BYTES) {
      return json({ error: 'The chat request is too large.' }, 413);
    }
    payload = JSON.parse(new TextDecoder().decode(body));
  } catch {
    return json({ error: 'Send valid JSON.' }, 400);
  }

  const { message, history = [] } = payload ?? {};
  if (!isValidText(message) || !isValidHistory(history)) {
    return json({ error: 'Send a message of 1–1,000 characters and up to three prior user/assistant exchanges.' }, 400);
  }

  const apiKey = process.env.PORTFOLIO_GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return json({ error: 'Portfolio chat is currently unavailable.' }, 503);
  }

  const contents = [...history, { role: 'user', text: message }].map(({ role, text }) => ({
    role: role === 'assistant' ? 'model' : 'user',
    parts: [{ text: text.trim() }],
  }));

  try {
    const ai = new GoogleGenAI({
      apiKey,
      vertexai: false,
      httpOptions: { baseUrl: 'https://generativelanguage.googleapis.com' },
    });
    const response = await ai.models.generateContent({
      model: MODEL,
      contents,
      config: {
        systemInstruction,
        maxOutputTokens: 512,
        abortSignal: AbortSignal.timeout(12000),
        httpOptions: { retryOptions: { attempts: 1 } },
      },
    });
    const reply = response.text?.trim().slice(0, MAX_REPLY_LENGTH);

    if (reply) {
      return json({ reply });
    }

    return json({ reply: 'I couldn’t answer that. Try asking about Saad’s projects, skills, or experience.' });
  } catch (error) {
    if (error?.status === 429) {
      return json({ error: 'Chat is busy right now. Please try again later.' }, 429);
    }
    return json({ error: 'Chat couldn’t respond right now. Please try again later.' }, 502);
  }
}
