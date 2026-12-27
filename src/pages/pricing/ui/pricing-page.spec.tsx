import { getByRole } from '@testing-library/dom';
import { describe, expect, it } from 'vitest';

import { renderNode } from '@/shared/testing/render';

import { PricingPage } from './pricing-page';

describe('PricingPage', () => {
  it('puts the pricing table inside main and the footer outside it', () => {
    const { container } = renderNode(<PricingPage />);
    const main = getByRole(container, 'main');
    const footer = getByRole(container, 'contentinfo');

    expect(main.querySelector('.pricing-table')).not.toBeNull();
    expect(main.contains(footer)).toBe(false);
    expect(main.nextElementSibling).toBe(footer);
  });

  it('has exactly one h1', () => {
    const { container } = renderNode(<PricingPage />);
    expect(container.querySelectorAll('h1')).toHaveLength(1);
  });
});
