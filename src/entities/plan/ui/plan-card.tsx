import { formatPrice } from '@/shared/lib/format-price';

import { PERIOD_SUFFIX, priceOf, type BillingPeriod, type Plan } from '../model/plan';

import './plan-card.css';

export interface PlanCardProps {
  readonly plan: Plan;
  readonly period: BillingPeriod;
  /** Animate the amount when it changes; off for the first (prerendered) paint. */
  readonly animatePrice?: boolean;
}

export const PlanCard = ({ plan, period, animatePrice = false }: PlanCardProps) => {
  const titleId = `plan-${plan.id}`;

  return (
    <article
      className={plan.featured ? 'plan-card plan-card--featured' : 'plan-card'}
      aria-labelledby={titleId}
    >
      <h2 id={titleId} className="plan-card__name">
        {plan.name}
      </h2>
      <p className="plan-card__price">
        <span className="plan-card__currency">$</span>
        <span
          key={period}
          className={animatePrice ? 'plan-card__amount plan-card__amount--enter' : 'plan-card__amount'}
        >
          {formatPrice(priceOf(plan, period))}
        </span>
        <span className="visually-hidden"> {PERIOD_SUFFIX[period]}</span>
      </p>
      <ul className="plan-card__features">
        {plan.features.map((feature) => (
          <li key={feature} className="plan-card__feature">
            {feature}
          </li>
        ))}
      </ul>
      <button type="button" className="plan-card__action" aria-describedby={titleId}>
        Learn More
      </button>
    </article>
  );
};
