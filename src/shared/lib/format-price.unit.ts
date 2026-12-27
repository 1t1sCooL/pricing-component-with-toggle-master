import { describe, expect, it } from 'vitest';

import { formatPrice } from './format-price';

describe('formatPrice', () => {
  it.each([
    [19.99, '19.99'],
    [199.99, '199.99'],
    [20, '20.00'],
    [0.5, '0.50'],
    [0, '0.00'],
  ])('formats %d as %s', (amount, expected) => {
    expect(formatPrice(amount)).toBe(expected);
  });
});
