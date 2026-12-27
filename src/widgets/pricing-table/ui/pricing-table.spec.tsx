import { getAllByRole, getByRole } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { PLANS, type Plan } from '@/entities/plan';
import { renderNode } from '@/shared/testing/render';

import { PricingTable } from './pricing-table';

const pricesIn = (container: HTMLElement) =>
  [...container.querySelectorAll('.plan-card__price')].map((p) => p.textContent);

const MONTHLY = ['$19.99 per month', '$24.99 per month', '$39.99 per month'];
const ANNUALLY = ['$199.99 per year', '$249.99 per year', '$399.99 per year'];

describe('PricingTable', () => {
  it('renders the page heading, the toggle and one card per plan', () => {
    const { container } = renderNode(<PricingTable />);
    expect(getByRole(container, 'heading', { level: 1, name: 'Our Pricing' })).toBeDefined();
    expect(getByRole(container, 'region', { name: 'Our Pricing' })).toBeDefined();
    expect(getAllByRole(container, 'article').map((a) => a.getAttribute('aria-labelledby'))).toEqual(
      PLANS.map((p) => `plan-${p.id}`),
    );
  });

  it('starts on monthly billing', () => {
    const { container } = renderNode(<PricingTable />);
    expect(getByRole(container, 'switch').getAttribute('aria-checked')).toBe('true');
    expect(pricesIn(container)).toEqual(MONTHLY);
  });

  it('accepts an initial period', () => {
    const { container } = renderNode(<PricingTable initialPeriod="annually" />);
    expect(pricesIn(container)).toEqual(ANNUALLY);
  });

  it('accepts custom plans', () => {
    const plans: Plan[] = [{ id: 'x', name: 'X', prices: { annually: 50, monthly: 5 }, features: ['A'] }];
    const { container } = renderNode(<PricingTable plans={plans} />);
    expect(pricesIn(container)).toEqual(['$5.00 per month']);
  });

  describe('billing toggle flow (integration)', () => {
    it('switches every card to annual prices and back by mouse', async () => {
      const { container } = renderNode(<PricingTable />);
      const control = getByRole(container, 'switch', { name: 'Monthly' });

      await userEvent.click(control);
      expect(control.getAttribute('aria-checked')).toBe('false');
      expect(pricesIn(container)).toEqual(ANNUALLY);

      await userEvent.click(control);
      expect(control.getAttribute('aria-checked')).toBe('true');
      expect(pricesIn(container)).toEqual(MONTHLY);
    });

    it('works from the keyboard: Tab to the switch, Space and Enter toggle it', async () => {
      const { container } = renderNode(<PricingTable />);
      await userEvent.tab();
      expect(document.activeElement).toBe(getByRole(container, 'switch'));

      await userEvent.keyboard(' ');
      expect(pricesIn(container)).toEqual(ANNUALLY);

      await userEvent.keyboard('{Enter}');
      expect(pricesIn(container)).toEqual(MONTHLY);
    });

    it('patches the existing DOM instead of re-creating the cards', async () => {
      const { container } = renderNode(<PricingTable />);
      const cards = getAllByRole(container, 'article');
      await userEvent.click(getByRole(container, 'switch'));
      expect(getAllByRole(container, 'article')).toEqual(cards);
    });

    it('animates prices only after the first period change', async () => {
      const { container } = renderNode(<PricingTable />);
      const animated = () => container.querySelectorAll('.plan-card__amount--enter').length;
      expect(animated()).toBe(0);

      await userEvent.click(getByRole(container, 'switch'));
      expect(animated()).toBe(PLANS.length);
    });

    it('leaves names, features and buttons untouched', async () => {
      const { container } = renderNode(<PricingTable />);
      const before = container.querySelectorAll('.plan-card__name, .plan-card__feature, .plan-card__action');
      const snapshot = [...before].map((n) => n.textContent);
      await userEvent.click(getByRole(container, 'switch'));
      const after = container.querySelectorAll('.plan-card__name, .plan-card__feature, .plan-card__action');
      expect([...after].map((n) => n.textContent)).toEqual(snapshot);
    });
  });
});
