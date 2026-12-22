import { Readable } from 'node:stream';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import portfolioChat from './netlify/functions/portfolio-chat.mjs';
import portfolioContact from './netlify/functions/portfolio-contact.mjs';

// Vite's local development server runs the same handler that Netlify deploys.
function localPortfolioApi() {
  return {
    name: 'local-portfolio-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, server.config.root, [
        'PORTFOLIO_GEMINI_API_KEY', 'GEMINI_API_KEY', 'PORTFOLIO_EMAILJS_',
      ]);
      const key = env.PORTFOLIO_GEMINI_API_KEY || env.GEMINI_API_KEY;
      if (key) process.env.PORTFOLIO_GEMINI_API_KEY = key;
      for (const name of ['SERVICE_ID', 'TEMPLATE_ID', 'PUBLIC_KEY', 'PRIVATE_KEY']) {
        const variable = `PORTFOLIO_EMAILJS_${name}`;
        if (env[variable]) process.env[variable] = env[variable];
      }

      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
        const handler = url.pathname === '/api/chat' ? portfolioChat
          : url.pathname === '/api/contact' ? portfolioContact : null;
        if (!handler) return next();

        try {
          const request = new Request(url, {
            method: req.method,
            headers: req.headers,
            ...(req.method === 'POST' ? { body: Readable.toWeb(req), duplex: 'half' } : {}),
          });
          const response = await handler(request);
          res.statusCode = response.status;
          response.headers.forEach((value, name) => res.setHeader(name, value));
          res.end(Buffer.from(await response.arrayBuffer()));
        } catch {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'This service is temporarily unavailable.' }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localPortfolioApi()],
  server: {
    port: 3000,
    open: false
  }
});
