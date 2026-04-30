import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { ArrowIcon } from '@/components/icons';

const SIGNALS = [
  { n: '01', h: 'Visual fingerprint', p: 'Color palette, typography stack, photo style, density. We read your store the way a magazine art director reads a moodboard.' },
  { n: '02', h: 'Voice register', p: "Sentence length, pronoun choice, sensory vocabulary. A wine store that says \u201cce vin sent l'\u00e9corce mouill\u00e9e\u201d reads differently than one that says \u201ctasting notes: forest floor.\u201d" },
  { n: '03', h: 'Audience archetype', p: 'Who buys here? We infer from product range, price ladder, and copy register, then look for creators whose audience already overlaps.' },
  { n: '04', h: 'Pace & posting cadence', p: "A creator who posts 4\u00d7 a week with crisp captions is a different fit than one who drops 1 long essay a month. We match cadence to your release rhythm." },
  { n: '05', h: 'Niche credibility', p: "We weight creators who are practitioners \u2014 sommeliers, vignerons, fromagers \u2014 over generalists. The audience trusts the lifelong palate." },
  { n: '06', h: 'Geographic resonance', p: 'A Bordeaux store often matches better with a Lyon sommelier than a Paris food generalist. We weight regional credibility.' },
];

export default function HowPage() {
  return (
    <>
      <PageHeader
        dark
        eyebrow="Methodology"
        title="How we read a store, then read a feed."
        sub={"Fourteen editorial signals \u2014 read on your store, read on every creator, cross-matched."}
      />
      <section className="tile tile-light">
        <div className="container" style={{ maxWidth: 880, margin: '0 auto' }}>
          {SIGNALS.map((s, i) => (
            <div key={i} style={{
              display: 'grid', gridTemplateColumns: '80px 1fr', gap: 32,
              padding: '32px 0',
              borderTop: i === 0 ? '1px solid #e5e5e5' : 'none',
              borderBottom: '1px solid #e5e5e5',
            }}>
              <div style={{ fontFamily: 'var(--font-geist-mono)', fontSize: 14, color: '#7c3aed' }}>{s.n}</div>
              <div>
                <h3 style={{ margin: '0 0 12px', fontFamily: 'var(--font-geist-sans)', fontSize: 24, fontWeight: 600, letterSpacing: '-0.4px' }}>{s.h}</h3>
                <p style={{ margin: 0, fontSize: 17, lineHeight: 1.55, color: '#262626' }}>{s.p}</p>
              </div>
            </div>
          ))}
          <div style={{ marginTop: 64, textAlign: 'center' }}>
            <Link className="btn btn-primary" href="/discover">See it on your store<ArrowIcon /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
