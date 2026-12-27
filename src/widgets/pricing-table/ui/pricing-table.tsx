import { Component } from 'inferno';

import { PLANS, PlanCard, type BillingPeriod, type Plan } from '@/entities/plan';
import { BillingToggle, DEFAULT_BILLING_PERIOD } from '@/features/billing-period';

import './pricing-table.css';

export interface PricingTableProps {
  readonly plans?: readonly Plan[];
  readonly initialPeriod?: BillingPeriod;
}

interface PricingTableState {
  readonly period: BillingPeriod;
  readonly hasChangedPeriod: boolean;
}

/** The only stateful node: Inferno has no hooks, so state lives in a class. */
export class PricingTable extends Component<PricingTableProps, PricingTableState> {
  override state: PricingTableState = {
    period: this.props.initialPeriod ?? DEFAULT_BILLING_PERIOD,
    hasChangedPeriod: false,
  };

  private readonly handlePeriodChange = (period: BillingPeriod): void => {
    this.setState({ period, hasChangedPeriod: true });
  };

  override render() {
    const { plans = PLANS } = this.props;
    const { period, hasChangedPeriod } = this.state;

    return (
      <section className="pricing-table" aria-labelledby="pricing-title">
        <header className="pricing-table__header">
          <h1 id="pricing-title" className="pricing-table__title">
            Our Pricing
          </h1>
          <BillingToggle period={period} onChange={this.handlePeriodChange} />
        </header>
        <div className="pricing-table__plans">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} period={period} animatePrice={hasChangedPeriod} />
          ))}
        </div>
      </section>
    );
  }
}
