import { describe, expect, it } from 'vitest';

import { PERIOD_SUFFIX, priceOf, type Plan } from './plan';
import { PLANS } from './plans';

const plan: Plan = {
  id: 'test',
  name: 'Test',
  prices: { annually: 100, monthly: 10 },
  features: [],
};

describe('priceOf', () => {
  it('returns the price for the requested billing period', () => {
    expect(priceOf(plan, 'monthly')).toBe(10);
    expect(priceOf(plan, 'annually')).toBe(100);
  });
});

describe('PERIOD_SUFFIX', () => {
  it('describes both billing periods for screen readers', () => {
    expect(PERIOD_SUFFIX).toEqual({ annually: 'per year', monthly: 'per month' });
  });
});

describe('PLANS', () => {
  it('matches the challenge content in order', () => {
    expect(PLANS.map(({ name, prices }) => [name, prices.monthly, prices.annually])).toEqual([
      ['Basic', 19.99, 199.99],
      ['Professional', 24.99, 249.99],
      ['Master', 39.99, 399.99],
    ]);
  });

  it('highlights exactly one plan, the middle one', () => {
    expect(PLANS.filter((p) => p.featured).map((p) => p.id)).toEqual(['professional']);
  });

  it('gives every plan three features and a unique id', () => {
    expect(PLANS.every((p) => p.features.length === 3)).toBe(true);
    expect(new Set(PLANS.map((p) => p.id)).size).toBe(PLANS.length);
  });

  it('keeps feature labels unique within a plan (they are list keys)', () => {
    expect(PLANS.every((p) => new Set(p.features).size === p.features.length)).toBe(true);
  });
});
