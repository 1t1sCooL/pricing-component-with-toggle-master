export type BillingPeriod = 'annually' | 'monthly';

export interface Plan {
  readonly id: string;
  readonly name: string;
  readonly prices: Readonly<Record<BillingPeriod, number>>;
  readonly features: readonly string[];
  readonly featured?: boolean;
}

export const PERIOD_SUFFIX: Readonly<Record<BillingPeriod, string>> = {
  annually: 'per year',
  monthly: 'per month',
};

export const priceOf = (plan: Plan, period: BillingPeriod): number => plan.prices[period];
