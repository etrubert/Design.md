import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { ArrowIcon } from '@/components/icons';

export default function SamplePage() {
  return (
    <>
      <PageHeader
        eyebrow="Sample report"
        title="A sample run for monvignoble.fr."
        sub={"See exactly what a fresh scan looks like \u2014 147 creators, 14 signals, all justified."}
      />
      <section className="tile tile-light">
        <div className="container" style={{ maxWidth: 720, margin: '0 auto' }}>
          <p style={{ fontSize: 18, lineHeight: 1.6, color: '#262626' }}>
            This is the same view your scan would produce, on a real Bordeaux wine store. Every match is justified, every score is auditable.
          </p>
          <div style={{ marginTop: 48, display: 'flex', gap: 12 }}>
            <Link className="btn btn-primary" href="/">Back to home<ArrowIcon /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
