import { test } from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { projectsData } from '../src/data/projects.js';

const publicAsset = (path) => new URL('../public' + path, import.meta.url);

test('each project screenshot has a full-size WebP and a smaller thumbnail', async () => {
  for (const project of projectsData) {
    assert.ok(project.images.length > 0, project.title);
    for (const { url, thumbnailUrl, caption } of project.images) {
      assert.ok(caption);
      assert.match(url, /\.webp$/);
      assert.match(thumbnailUrl, /-thumb\.webp$/);
      const [full, thumbnail] = await Promise.all([
        sharp(fileURLToPath(publicAsset(url))).metadata(),
        sharp(fileURLToPath(publicAsset(thumbnailUrl))).metadata(),
      ]);
      assert.equal(full.format, 'webp', url);
      assert.equal(thumbnail.format, 'webp', thumbnailUrl);
      assert.ok(thumbnail.width <= 160 && thumbnail.width < full.width, thumbnailUrl);
    }
  }
});
