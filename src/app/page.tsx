import Link from 'next/link';
import { PORTRAITS } from '@/data/creators';
import { ArrowIcon, CheckIcon } from '@/components/icons';
import CreatorImage from '@/components/CreatorImage';
import ResultsView from '@/components/ResultsView';
import PricingSection from '@/components/PricingSection';
import HeroInput from './HeroInput';

export default function HomePage() {
  const featured = PORTRAITS.slice(0, 5);
  const lou = PORTRAITS[0];

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="hero tile-light" style={{ paddingTop: 80, paddingBottom: 0 }}>
        <div className="hero-inner">
          <span className="eyebrow"><span className="eyebrow-dot" />Editorial creator discovery</span>
          <h1>The creators who<br />actually <em>fit</em><br />your store.</h1>
          <p className="hero-sub">
            Paste your store. We find creators whose audience, voice, and aesthetic match the world you&apos;ve already built &mdash; not just the volume you&apos;d like to buy.
          </p>
          <HeroInput />
          <div className="hero-trust">
            <span><CheckIcon className="check-violet" />No card to start</span>
            <span><CheckIcon className="check-violet" />147 platforms scanned</span>
            <span><CheckIcon className="check-violet" />Every match is justified</span>
          </div>
        </div>
      </section>

      {/* ── Showcase strip ────────────────────────────────── */}
      <div style={{ padding: '0 0 96px', background: '#fff' }}>
        <div className="hero-showcase">
          {featured.map((p) => (
            <Link href={`/creator/${p.id}`} className="creator-thumb" key={p.id} style={{ textDecoration: 'none', cursor: 'pointer' }}>
              <CreatorImage src={p.img} bg={p.bg} alt={p.name} mode="tall" />
              <div className="meta">{p.name}<small>{p.handle} &middot; {p.niche}</small></div>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Logo strip ────────────────────────────────────── */}
      <div className="logo-strip">
        <div className="logo-strip-inner">
          <span className="logo-strip-label">Trusted by editorial brands</span>
          <div className="logo-strip-logos">
            <span className="logo-fake" style={{ fontStyle: 'italic' }}>monvignoble</span>
            <span className="logo-fake" style={{ fontWeight: 700 }}>MAISON&amp;CO</span>
            <span className="logo-fake" style={{ letterSpacing: '4px' }}>RUSTICA</span>
            <span className="logo-fake" style={{ fontFamily: 'var(--font-geist-mono)' }}>artefact/</span>
            <span className="logo-fake">tabl&eacute;e</span>
            <span className="logo-fake" style={{ fontWeight: 300, letterSpacing: '-0.05em' }}>Petit&middot;Bois</span>
          </div>
        </div>
      </div>

      {/* ── How it works ──────────────────────────────────── */}
      <section className="tile tile-dark">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: '#a3a3a3' }}>
              <span className="eyebrow-dot" />How it works
            </span>
            <h2>Three steps. No questionnaires. No keyword guessing.</h2>
            <p>We read your store the way an editor would &mdash; and surface the creators whose feeds already feel like your brand&apos;s quiet sister publication.</p>
          </div>
          <div className="steps-grid">
            {[
              { n: '01 / Paste', h: 'Drop your URL', p: 'One paste. We crawl your products, your photography, your typographic voice, your color palette.' },
              { n: '02 / Match', h: 'We read it like an editor', p: 'Aesthetic fingerprint, audience archetype, voice register. Then we cross-match against every creator on five platforms.' },
              { n: '03 / Shortlist', h: 'Export, brief, ship', p: 'Save your shortlist, export contact details, brief them with the same editorial DNA we used to find them.' },
            ].map((s, i) => (
              <div className="step" key={i}>
                <div className="step-num">{s.n}</div>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 48, textAlign: 'center' }}>
            <Link className="btn btn-primary" href="/how">Read the methodology<ArrowIcon /></Link>
          </div>
        </div>
      </section>

      {/* ── Creator feature ───────────────────────────────── */}
      <section className="tile tile-parchment">
        <div className="container">
          <div className="two-up">
            <div>
              <span className="eyebrow"><span className="eyebrow-dot" />Why creators stay</span>
              <h2>Lou doesn&apos;t post for brands. Brands ship to her because we read her feed first.</h2>
              <p>The old way: a brief, a bulk-send, a 0.4% reply rate, and a creator who&apos;d rather not.</p>
              <p>Our way: we surface Lou Marchand because her feed quietly aligns with yours &mdash; same warm cream tones, same Sunday-morning pace, same audience who buys real bottles.</p>
              <div style={{ marginTop: 32, display: 'flex', gap: 12 }}>
                <Link className="btn btn-primary" href="/how">See the methodology<ArrowIcon /></Link>
                <Link className="btn btn-ghost" href="/creator/lou">Read Lou&apos;s profile</Link>
              </div>
            </div>
            <Link href="/creator/lou" className="two-up-visual" style={{ cursor: 'pointer', display: 'block' }}>
              <CreatorImage src={lou.img} bg={lou.bg} alt={lou.name} mode="tall" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Results preview ───────────────────────────────── */}
      <ResultsView />

      {/* ── Stats tile ────────────────────────────────────── */}
      <section className="tile tile-dark-2">
        <div className="container">
          <div className="section-head" style={{ maxWidth: 840 }}>
            <span className="eyebrow" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: '#a3a3a3' }}>
              <span className="eyebrow-dot" />What we read
            </span>
            <h2 style={{ color: '#fafafa' }}>One paste reads further than a brief ever does.</h2>
          </div>
          <div className="stat-strip" style={{ marginTop: 0, paddingTop: 0, borderTop: 'none' }}>
            <div className="stat"><div className="value" style={{ color: '#fafafa' }}>5</div><div className="label">platforms scanned per match</div></div>
            <div className="stat"><div className="value" style={{ color: '#fafafa' }}>2.4M</div><div className="label">creators in our editorial index</div></div>
            <div className="stat"><div className="value" style={{ color: '#fafafa' }}>14</div><div className="label">aesthetic signals per creator</div></div>
            <div className="stat"><div className="value" style={{ color: '#a78bfa' }}>96<span style={{ fontSize: 24, marginLeft: 2 }}>%</span></div><div className="label">avg. brand-fit on first export</div></div>
          </div>
        </div>
      </section>

      {/* ── Pricing ───────────────────────────────────────── */}
      <PricingSection />

      {/* ── Closing CTA ───────────────────────────────────── */}
      <section className="tile tile-parchment" style={{ paddingTop: 96, paddingBottom: 96 }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{
            fontFamily: 'var(--font-geist-sans, Geist)',
            fontSize: 64,
            fontWeight: 600,
            letterSpacing: '-1.5px',
            lineHeight: 1.05,
            margin: '0 0 24px',
            maxWidth: 900,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}>
            Your store is already a magazine. Let it run a creator section.
          </h2>
          <p style={{ margin: '0 auto 40px', maxWidth: 560, fontSize: 20, color: '#525252', fontWeight: 300 }}>
            Free to scan. Free to read every match. Pay only when you export.
          </p>
          <div style={{ display: 'inline-flex', gap: 12 }}>
            <Link className="btn btn-primary" href="/discover">Paste your store<ArrowIcon /></Link>
            <Link className="btn btn-ghost" href="/sample">See sample report</Link>
          </div>
        </div>
      </section>
    </>
  );
}
