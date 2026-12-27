import { getByRole } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { renderNode } from '@/shared/testing/render';

import { Switch } from './switch';

const setup = (checked = false) => {
  const onToggle = vi.fn();
  const { container } = renderNode(
    <>
      <span id="label">Monthly</span>
      <Switch checked={checked} labelledBy="label" onToggle={onToggle} />
    </>,
  );
  return { onToggle, control: getByRole(container, 'switch') };
};

describe('Switch', () => {
  it('is a non-submitting button with the switch role and an external label', () => {
    const { control } = setup();
    expect(control.tagName).toBe('BUTTON');
    expect(control.getAttribute('type')).toBe('button');
    expect(control.getAttribute('aria-labelledby')).toBe('label');
  });

  it.each([
    [true, 'true'],
    [false, 'false'],
  ])('reflects checked=%s in aria-checked', (checked, expected) => {
    expect(setup(checked).control.getAttribute('aria-checked')).toBe(expected);
  });

  it('gets its accessible name from the label element', () => {
    const { container } = renderNode(
      <>
        <span id="name">Monthly</span>
        <Switch checked labelledBy="name" onToggle={() => undefined} />
      </>,
    );
    expect(getByRole(container, 'switch', { name: 'Monthly' })).toBeDefined();
  });

  it('calls onToggle on click', async () => {
    const { control, onToggle } = setup();
    await userEvent.click(control);
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it.each(['{Enter}', ' '])('calls onToggle from the keyboard (%s)', async (key) => {
    const { control, onToggle } = setup();
    control.focus();
    await userEvent.keyboard(key);
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('hides the decorative knob from assistive tech', () => {
    const { control } = setup();
    expect(control.querySelector('.switch__knob')?.getAttribute('aria-hidden')).toBe('true');
  });
});
