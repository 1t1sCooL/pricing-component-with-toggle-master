import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { injectApp, renderApp } from './entry-server';

const html = renderApp();

describe('renderApp (prerender)', () => {
  it('renders the page landmarks and heading', () => {
    expect(html).toMatch(/^<main class="pricing-page">/);
    expect(html).toContain('<h1 class="pricing-table__title" id="pricing-title">Our Pricing</h1>');
    expect(html).toMatch(/<\/main><footer class="site-footer">/);
  });

  it('prerenders the default monthly state', () => {
    expect(html).toContain('aria-checked="true"');
    for (const price of ['19.99', '24.99', '39.99']) expect(html).toContain(price);
    expect(html).not.toContain('199.99');
  });

  it('does not animate the prerendered prices', () => {
    expect(html).not.toContain('plan-card__amount--enter');
  });

  it('outputs real buttons with explicit types', () => {
    expect(html.match(/<button[^>]*type="button"/g)).toHaveLength(4);
  });

  it('is deterministic between renders', () => {
    expect(renderApp()).toBe(html);
  });

  it('injects into the real index.html template', () => {
    const template = readFileSync(new URL('../../../index.html', import.meta.url), 'utf8');
    const page = injectApp(template, html);
    expect(page).toContain(`<div id="root">${html}</div>`);
    expect(page).not.toContain('<!--app-html-->');
  });
});
