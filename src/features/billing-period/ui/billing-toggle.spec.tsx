import { getByRole } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import type { BillingPeriod } from '@/entities/plan';
import { renderNode } from '@/shared/testing/render';

import { BillingToggle } from './billing-toggle';

const setup = (period: BillingPeriod) => {
  const onChange = vi.fn();
  const { container } = renderNode(<BillingToggle period={period} onChange={onChange} />);
  return { container, onChange, control: getByRole(container, 'switch', { name: 'Monthly' }) };
};

describe('BillingToggle', () => {
  it('shows both period labels around the switch', () => {
    const { container } = setup('monthly');
    expect(container.textContent).toBe('AnnuallyMonthly');
    const [first, , last] = container.firstElementChild?.children ?? [];
    expect(first?.textContent).toBe('Annually');
    expect(last?.textContent).toBe('Monthly');
  });

  it.each([
    ['monthly', 'true'],
    ['annually', 'false'],
  ] as const)('reflects %s billing as aria-checked=%s', (period, expected) => {
    expect(setup(period).control.getAttribute('aria-checked')).toBe(expected);
  });

  it.each([
    ['monthly', 'annually'],
    ['annually', 'monthly'],
  ] as const)('requests %s → %s on toggle', async (from, to) => {
    const { control, onChange } = setup(from);
    await userEvent.click(control);
    expect(onChange).toHaveBeenCalledExactlyOnceWith(to);
  });
});
