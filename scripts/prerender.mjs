import { readFile, writeFile } from 'node:fs/promises';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({
  mode: 'production',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
});

try {
  const { default: App } = await server.ssrLoadModule('/src/app/App.jsx');
  const markup = renderToString(React.createElement(App));
  const output = new URL('../dist/index.html', import.meta.url);
  const html = await readFile(output, 'utf8');
  const placeholder = '<div id="root"></div>';
  if (!html.includes(placeholder)) {
    throw new Error('The portfolio root was not found in the built HTML.');
  }
  await writeFile(output, html.replace(placeholder, () => `<div id="root" data-prerendered>${markup}</div>`));
  console.log('Pre-rendered the portfolio into dist/index.html.');
} finally {
  await server.close();
}
