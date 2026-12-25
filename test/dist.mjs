// Loads the built package in plain Node, as the Next.js Pages Router does on the
// server. Run it after `pnpm run build`.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import * as esm from 'next-google-ads';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const cjs = createRequire(import.meta.url)('next-google-ads');

for (const [format, { GoogleAdsense }] of Object.entries({ esm, cjs })) {
  const html = renderToStaticMarkup(
    createElement(GoogleAdsense, { client: 'ca-pub-123', slot: '123456' })
  );
  assert.match(html, /<ins [^>]*data-ad-slot="123456"/, format);
}

// Without the directive, Server Components cannot import the package.
for (const file of ['index.mjs', 'index.cjs']) {
  const code = readFileSync(
    new URL(`../dist/${file}`, import.meta.url),
    'utf8'
  );
  assert.match(code, /^(['"])use client\1;/, file);
}
