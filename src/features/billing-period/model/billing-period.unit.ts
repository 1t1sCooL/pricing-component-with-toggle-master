import { describe, expect, it } from 'vitest';

import {
  BILLING_PERIOD_LABEL,
  DEFAULT_BILLING_PERIOD,
  isMonthly,
  toggleBillingPeriod,
} from './billing-period';

describe('billing period model', () => {
  it('starts on monthly billing like the design', () => {
    expect(DEFAULT_BILLING_PERIOD).toBe('monthly');
  });

  it('toggles between the two periods', () => {
    expect(toggleBillingPeriod('monthly')).toBe('annually');
    expect(toggleBillingPeriod('annually')).toBe('monthly');
  });

  it('round-trips after two toggles', () => {
    expect(toggleBillingPeriod(toggleBillingPeriod('monthly'))).toBe('monthly');
  });

  it('reports whether the period is monthly', () => {
    expect(isMonthly('monthly')).toBe(true);
    expect(isMonthly('annually')).toBe(false);
  });

  it('labels both periods', () => {
    expect(BILLING_PERIOD_LABEL).toEqual({ annually: 'Annually', monthly: 'Monthly' });
  });
});
