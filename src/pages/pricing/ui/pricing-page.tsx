import { PricingTable } from '@/widgets/pricing-table';
import { SiteFooter } from '@/widgets/site-footer';

import './pricing-page.css';

export const PricingPage = () => (
  <>
    <main className="pricing-page">
      <PricingTable />
    </main>
    <SiteFooter />
  </>
);
