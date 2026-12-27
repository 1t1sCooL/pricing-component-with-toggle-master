import type { BillingPeriod } from '@/entities/plan';

export const DEFAULT_BILLING_PERIOD: BillingPeriod = 'monthly';

export const BILLING_PERIOD_LABEL: Readonly<Record<BillingPeriod, string>> = {
  annually: 'Annually',
  monthly: 'Monthly',
};

export const toggleBillingPeriod = (period: BillingPeriod): BillingPeriod =>
  period === 'monthly' ? 'annually' : 'monthly';

export const isMonthly = (period: BillingPeriod): boolean => period === 'monthly';
