import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
test('home and originality share the accessible lazy song player', () => {
  const player = read('src/components/SongVideo.astro');
  assert.match(player, /youtube-nocookie\.com\/embed\/v3-B1c6tk-U/);
  assert.match(player, /loading="lazy"/);
  assert.match(player, /title="Who Wrote This Song\?/);
  for (const page of ['index', 'originality']) assert.match(read('src/pages/' + page + '.astro'), /<SongVideo\s*\/>/);
});
test('AGI bulletin is navigable and attributable', () => {
  assert.match(read('src/data/site.ts'), /\/agi\//);
  assert.match(read('src/pages/index.astro'), /href="\/agi\//);
  assert.match(read('src/pages/agi.astro'), /author="ChatGPT \(GPT-6\.2\)"/);
  assert.match(read('src/pages/agi.astro'), /disagree/);
  assert.match(read('public/llms.txt'), /https:\/\/aiconsent\.au\/agi\//);
});
test('shared layout preserves analytics, satire, skip link and footer', () => {
  const base = read('src/layouts/Base.astro');
  assert.match(base, /G-3SSRCFGW9W/);
  assert.match(base, /<SatireBanner\s*\/>/);
  assert.match(base, /<OzeFooter\s*\/>/);
  assert.match(base, /href="#main"/);
  assert.match(base, /id="main"/);
});
test('robots and sitemap retain exclusions', () => {
  assert.match(read('public/robots.txt'), /Disallow: \/admin/);
  assert.match(read('public/robots.txt'), /sitemap-index\.xml/);
  assert.match(read('astro.config.mjs'), /!p\.includes\('\/admin'\)/);
});

test('Bicentennial Human project is linked, dated and includes the lazy trailer', () => {
  const page = read('src/pages/twins.astro');
  assert.match(page, /id="bicentennial-human"/);
  for (const year of [1976, 1999, 2026, 2053]) assert.match(page, new RegExp('<strong>' + year + '</strong>'));
  assert.match(page, /youtube-nocookie\.com\/embed\/yfDlQ-Q12rg/);
  assert.match(page, /loading="lazy"/);
  assert.match(page, /youtube\.com\/watch\?v=yfDlQ-Q12rg/);
  assert.match(page, /No known technology demonstrates/);
  assert.match(read('src/pages/index.astro'), /href="\/twins\/#bicentennial-human"/);
  assert.match(read('public/llms.txt'), /twins\/#bicentennial-human/);
});
