import { getAllByRole, getByRole } from '@testing-library/dom';
import { describe, expect, it } from 'vitest';

import { renderNode } from '@/shared/testing/render';

import type { BillingPeriod, Plan } from '../model/plan';
import { PLANS } from '../model/plans';

import { PlanCard } from './plan-card';

const [basic, professional] = PLANS as [Plan, Plan, Plan];

const renderCard = (plan: Plan, period: BillingPeriod = 'monthly') =>
  renderNode(<PlanCard plan={plan} period={period} />);

describe('PlanCard', () => {
  it('is an article named by its plan heading', () => {
    const { container } = renderCard(basic);
    expect(getByRole(container, 'article', { name: 'Basic' })).toBeDefined();
    expect(getByRole(container, 'heading', { level: 2, name: 'Basic' })).toBeDefined();
  });

  it.each([
    ['monthly', '$19.99 per month'],
    ['annually', '$199.99 per year'],
  ] as const)('shows the %s price with a spoken period', (period, text) => {
    const { container } = renderCard(basic, period);
    expect(container.querySelector('.plan-card__price')?.textContent).toBe(text);
  });

  it('keeps the period suffix visually hidden', () => {
    const { container } = renderCard(basic);
    expect(container.querySelector('.plan-card__price .visually-hidden')?.textContent).toBe(' per month');
  });

  it('lists every feature', () => {
    const { container } = renderCard(basic);
    expect(getAllByRole(container, 'listitem').map((li) => li.textContent)).toEqual([...basic.features]);
  });

  it('renders a non-submitting "Learn More" button described by the plan name', () => {
    const { container } = renderCard(basic);
    const button = getByRole(container, 'button', { name: 'Learn More', description: 'Basic' });
    expect(button.getAttribute('type')).toBe('button');
  });

  it('marks only the featured plan with the modifier class', () => {
    expect(renderCard(basic).container.firstElementChild?.className).toBe('plan-card');
    expect(renderCard(professional).container.firstElementChild?.className).toBe(
      'plan-card plan-card--featured',
    );
  });

  it('updates the price in place when the period changes', () => {
    const { container, rerender } = renderCard(basic);
    const price = container.querySelector('.plan-card__price');
    rerender(<PlanCard plan={basic} period="annually" />);
    expect(container.querySelector('.plan-card__price')).toBe(price);
    expect(price?.textContent).toBe('$199.99 per year');
  });

  describe('price animation', () => {
    const amountIn = (container: HTMLElement) => container.querySelector('.plan-card__amount');

    it('is off by default so the first paint stays static', () => {
      expect(amountIn(renderCard(basic).container)?.className).toBe('plan-card__amount');
    });

    it('adds the enter modifier when enabled', () => {
      const { container } = renderNode(<PlanCard plan={basic} period="monthly" animatePrice />);
      expect(amountIn(container)?.className).toBe('plan-card__amount plan-card__amount--enter');
    });

    it('re-creates the amount node on a period change so the animation replays', () => {
      const { container, rerender } = renderNode(<PlanCard plan={basic} period="monthly" animatePrice />);
      const before = amountIn(container);
      rerender(<PlanCard plan={basic} period="annually" animatePrice />);
      expect(amountIn(container)).not.toBe(before);
      expect(amountIn(container)?.textContent).toBe('199.99');
    });

    it('keeps the amount node when only unrelated props re-render', () => {
      const { container, rerender } = renderNode(<PlanCard plan={basic} period="monthly" animatePrice />);
      const before = amountIn(container);
      rerender(<PlanCard plan={basic} period="monthly" animatePrice />);
      expect(amountIn(container)).toBe(before);
    });
  });
});
