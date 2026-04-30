import PageHeader from '@/components/PageHeader';
import ResultsView from '@/components/ResultsView';

export default function DiscoverPage() {
  return (
    <>
      <PageHeader
        eyebrow="Discover"
        title="147 creators matched to monvignoble.fr"
        sub="Ranked by aesthetic fit, justified by 14 editorial signals each."
      />
      <ResultsView />
    </>
  );
}
