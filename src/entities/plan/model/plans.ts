import type { Plan } from './plan';

export const PLANS: readonly Plan[] = [
  {
    id: 'basic',
    name: 'Basic',
    prices: { annually: 199.99, monthly: 19.99 },
    features: ['500 GB Storage', '2 Users Allowed', 'Send up to 3 GB'],
  },
  {
    id: 'professional',
    name: 'Professional',
    prices: { annually: 249.99, monthly: 24.99 },
    features: ['1 TB Storage', '5 Users Allowed', 'Send up to 10 GB'],
    featured: true,
  },
  {
    id: 'master',
    name: 'Master',
    prices: { annually: 399.99, monthly: 39.99 },
    features: ['2 TB Storage', '10 Users Allowed', 'Send up to 20 GB'],
  },
];
