import type { BillingPeriod } from '@/entities/plan';
import { Switch } from '@/shared/ui/switch';

import { BILLING_PERIOD_LABEL, isMonthly, toggleBillingPeriod } from '../model/billing-period';

import './billing-toggle.css';

export interface BillingToggleProps {
  readonly period: BillingPeriod;
  readonly onChange: (period: BillingPeriod) => void;
}

const MONTHLY_LABEL_ID = 'billing-period-monthly';

export const BillingToggle = ({ period, onChange }: BillingToggleProps) => (
  <div className="billing-toggle">
    <span className="billing-toggle__label">{BILLING_PERIOD_LABEL.annually}</span>
    <Switch
      checked={isMonthly(period)}
      labelledBy={MONTHLY_LABEL_ID}
      onToggle={() => onChange(toggleBillingPeriod(period))}
    />
    <span id={MONTHLY_LABEL_ID} className="billing-toggle__label">
      {BILLING_PERIOD_LABEL.monthly}
    </span>
  </div>
);
