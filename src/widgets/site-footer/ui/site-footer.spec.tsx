import { getAllByRole, getByRole } from '@testing-library/dom';
import { describe, expect, it } from 'vitest';

import { renderNode } from '@/shared/testing/render';

import { SiteFooter } from './site-footer';

describe('SiteFooter', () => {
  it('renders the attribution as a contentinfo landmark', () => {
    const { container } = renderNode(<SiteFooter />);
    expect(getByRole(container, 'contentinfo').textContent).toBe(
      'Challenge by Frontend Mentor. Coded by 1t1sCooL.',
    );
  });

  it.each([
    ['Frontend Mentor', 'https://www.frontendmentor.io?ref=challenge'],
    ['1t1sCooL', 'https://mmalabugin.ru/'],
  ])('links "%s" to %s', (name, href) => {
    const { container } = renderNode(<SiteFooter />);
    expect(getByRole(container, 'link', { name }).getAttribute('href')).toBe(href);
  });

  it('opens links in a new tab without leaking window.opener', () => {
    const { container } = renderNode(<SiteFooter />);
    for (const link of getAllByRole(container, 'link')) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    }
  });
});
