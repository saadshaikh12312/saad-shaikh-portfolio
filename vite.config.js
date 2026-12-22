import { Readable } from 'node:stream';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import portfolioChat from './netlify/functions/portfolio-chat.mjs';

// Vite's local development server runs the same handler that Netlify deploys.
function localChatApi() {
  return {
    name: 'local-chat-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, server.config.root, ['PORTFOLIO_GEMINI_API_KEY', 'GEMINI_API_KEY']);
      const key = env.PORTFOLIO_GEMINI_API_KEY || env.GEMINI_API_KEY;
      if (key) process.env.PORTFOLIO_GEMINI_API_KEY = key;

      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url, 'http://localhost');
        if (url.pathname !== '/api/chat') return next();

        try {
          const request = new Request(url, {
            method: req.method,
            headers: req.headers,
            ...(req.method === 'POST' ? { body: Readable.toWeb(req), duplex: 'half' } : {}),
          });
          const response = await portfolioChat(request);
          res.statusCode = response.status;
          response.headers.forEach((value, name) => res.setHeader(name, value));
          res.end(Buffer.from(await response.arrayBuffer()));
        } catch {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Chat is temporarily unavailable.' }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localChatApi()],
  server: {
    port: 3000,
    open: false
  }
});
