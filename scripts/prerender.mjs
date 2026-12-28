import { readFile, writeFile } from 'node:fs/promises';
import React from 'react';
import sharp from 'sharp';
import { projectsData } from '../src/data/projects.js';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

// Keep the original gallery images and generate smaller candidates for the cards.
for (const project of projectsData) {
  for (const image of project.images) {
    for (const [path, widths] of [[image.previewUrl, [480, 640]], [image.thumbnailUrl, [80]]]) {
      for (const width of widths) {
        const output = path.replace('.webp', `-${width}.webp`);
        await sharp(`public${image.url}`)
          .resize({ width })
          .webp({ quality: 78 })
          .toFile(`dist${output}`);
      }
    }
  }
}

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
  let html = await readFile(output, 'utf8');

  // The single-page build has one small stylesheet. Include it in the initial
  // document so the prerendered content can paint without another request.
  const stylesheet = html.match(/<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)">/);
  if (stylesheet) {
    const css = await readFile(new URL(`.${stylesheet[1]}`, output), 'utf8');
    html = html.replace(stylesheet[0], () => `<style>${css}</style>`);
  }
  const placeholder = '<div id="root"></div>';
  if (!html.includes(placeholder)) {
    throw new Error('The portfolio root was not found in the built HTML.');
  }
  await writeFile(output, html.replace(placeholder, () => `<div id="root" data-prerendered>${markup}</div>`));
  console.log('Pre-rendered the portfolio into dist/index.html.');
} finally {
  await server.close();
}
