import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { APP_PLACEHOLDER, injectApp } from './inject-app';

const indexHtml = readFileSync(new URL('../../../index.html', import.meta.url), 'utf8');

describe('injectApp', () => {
  it('replaces the placeholder with the rendered markup', () => {
    expect(injectApp(`<div id="root">${APP_PLACEHOLDER}</div>`, '<main></main>')).toBe(
      '<div id="root"><main></main></div>',
    );
  });

  it('inserts markup literally, without $-pattern substitution', () => {
    expect(injectApp(APP_PLACEHOLDER, '<p>$&amp; $19.99</p>')).toBe('<p>$&amp; $19.99</p>');
  });

  it('throws when the template lost its placeholder', () => {
    expect(() => injectApp('<div id="root"></div>', '<main></main>')).toThrow(APP_PLACEHOLDER);
  });

  it('finds the placeholder inside the root node of index.html', () => {
    expect(indexHtml).toContain(`<div id="root">${APP_PLACEHOLDER}</div>`);
  });
});

describe('index.html font loading', () => {
  it('preloads exactly the file that @font-face uses', () => {
    const preload = /<link rel="preload" href="([^"]+)" as="font"/.exec(indexHtml)?.[1];
    const fontFace = /src: url\('([^']+)'\) format\('woff2'\)/.exec(indexHtml)?.[1];
    expect(preload).toBeDefined();
    expect(preload).toBe(fontFace);
  });

  it('never blocks rendering on the web font', () => {
    expect(indexHtml).toContain('font-display: optional');
  });
});
