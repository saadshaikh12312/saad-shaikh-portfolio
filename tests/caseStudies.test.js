import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { projectsData } from '../src/data/projects.js';

test('case study links have independent indexable HTML, local images and sitemap entries', async () => {
  const base = 'https://saadshaikh-portfolio.netlify.app';
  const sitemap = await readFile('public/sitemap.xml', 'utf8');
  const studies = projectsData.filter(project => project.caseStudyUrl);
  assert.equal(studies.length, 2);
  for (const project of studies) {
    const path = project.caseStudyUrl;
    const html = await readFile(`public${path}index.html`, 'utf8');
    assert.match(html, /<h1>[^<]+<\/h1>/);
    assert.ok(html.includes(`<link rel="canonical" href="${base}${path}">`));
    assert.ok(sitemap.includes(`<loc>${base}${path}</loc>`));
    assert.ok(html.includes('Technical challenge'));
    assert.ok(html.includes('href="/#projects"'));
    assert.doesNotMatch(html, /<script\b/i);
    for (const match of html.matchAll(/<img src="([^"]+)"[^>]+alt="[^"]+"/g)) {
      await access(`public${match[1]}`);
    }
  }
});
