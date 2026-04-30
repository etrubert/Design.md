import PageHeader from '@/components/PageHeader';
import PricingSection from '@/components/PricingSection';

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Three tiers, no seat trick."
        sub="Pay for the scans you run, not for the people sitting in front of them."
      />
      <PricingSection />
    </>
  );
}
