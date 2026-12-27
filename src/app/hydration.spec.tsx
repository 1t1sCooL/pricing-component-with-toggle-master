import { getByRole } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'inferno-server';
import { describe, expect, it } from 'vitest';

import { withServerHtml } from '@/shared/testing/render';

import { App } from './ui/app';

const serverHtml = renderToString(<App />);

describe('prerendered app hydration (integration)', () => {
  it('adopts the server markup instead of replacing it', () => {
    const { container, hydrate } = withServerHtml(serverHtml);
    const main = container.querySelector('main');

    hydrate(<App />);

    expect(container.querySelector('main')).toBe(main);
    expect(container.innerHTML).toBe(serverHtml);
  });

  it('makes the server markup interactive', async () => {
    const { container, hydrate } = withServerHtml(serverHtml);
    hydrate(<App />);

    await userEvent.click(getByRole(container, 'switch', { name: 'Monthly' }));

    expect(container.querySelector('.plan-card__price')?.textContent).toBe('$199.99 per year');
  });
});
