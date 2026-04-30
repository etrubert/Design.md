import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { ArrowIcon } from '@/components/icons';

const PARAGRAPHS = [
  "The creator economy is full of dashboards that count followers. None of them count fit.",
  "We built Matchfluence as the editorial layer the creator economy never had \u2014 one that reads your store the way a magazine reads a culture, and surfaces the people whose feeds already feel like a sister publication.",
  "We don\u2019t sell volume. We sell that small, rare, expensive feeling of: this creator is the right one. The brief writes itself.",
  "We\u2019re a team of 7 in Paris. We read every match before we ship it.",
];

export default function ManifestoPage() {
  return (
    <>
      <PageHeader
        dark
        eyebrow="Manifesto"
        title="We started Matchfluence because briefs are bad reading."
        sub={"Brands write briefs. Creators ignore them. Audiences feel the disconnect. We thought: what if the match came first, and the brief came second?"}
      />
      <section className="tile tile-light">
        <div className="container" style={{ maxWidth: 720, margin: '0 auto' }}>
          {PARAGRAPHS.map((p, i) => (
            <p key={i} style={{ margin: '0 0 24px', fontSize: 22, lineHeight: 1.45, fontWeight: 300, color: '#262626', letterSpacing: '-0.2px' }}>{p}</p>
          ))}
          <div style={{ marginTop: 48, display: 'flex', gap: 12 }}>
            <Link className="btn btn-primary" href="/discover">Try it<ArrowIcon /></Link>
            <Link className="btn btn-ghost" href="/contact">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
