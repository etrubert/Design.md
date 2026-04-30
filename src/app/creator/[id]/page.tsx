import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PORTRAITS, PLATFORM_COLORS } from '@/data/creators';
import CreatorImage from '@/components/CreatorImage';
import { ArrowIcon } from '@/components/icons';
import CreatorProfileActions from './CreatorProfileActions';

export function generateStaticParams() {
  return PORTRAITS.map((p) => ({ id: p.id }));
}

export default async function CreatorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = PORTRAITS.find((r) => r.id === id);
  if (!p) notFound();

  const similar = PORTRAITS.filter((r) => r.id !== id).slice(0, 4);

  return (
    <>
      <section className="tile tile-light" style={{ paddingTop: 32, paddingBottom: 64 }}>
        <div className="container">
          <Link href="/discover" className="btn btn-ghost" style={{ marginBottom: 32, height: 36, fontSize: 13, padding: '0 14px', textDecoration: 'none' }}>
            &larr; All results
          </Link>
          <div className="two-up" style={{ alignItems: 'flex-start' }}>
            <div className="two-up-visual" style={{ aspectRatio: '4/5' }}>
              <CreatorImage src={p.img} bg={p.bg} alt={p.name} mode="tall" />
            </div>
            <div>
              <span className="eyebrow"><span className="eyebrow-dot" />{p.location}</span>
              <h1 style={{ margin: '20px 0 12px', fontFamily: 'var(--font-geist-sans)', fontSize: 56, fontWeight: 600, letterSpacing: '-1.2px', lineHeight: 1.05 }}>{p.name}</h1>
              <div style={{ fontFamily: 'var(--font-geist-mono)', fontSize: 15, color: '#525252', marginBottom: 24 }}>{p.handle}</div>
              <p style={{ fontSize: 20, lineHeight: 1.5, color: '#262626', fontWeight: 300, marginBottom: 24 }}>{p.bio}</p>
              <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap' }}>
                <span className="platform-badge"><span className="chip-dot" style={{ background: PLATFORM_COLORS[p.platform] }} />{p.platform}</span>
                <span className="niche-tag">{p.niche}</span>
                <span className="match-pill">{p.match}% match</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, padding: '24px 0', borderTop: '1px solid #e5e5e5', borderBottom: '1px solid #e5e5e5', marginBottom: 32 }}>
                <div><div style={{ fontFamily: 'var(--font-geist-sans)', fontSize: 24, fontWeight: 600, letterSpacing: '-0.4px' }}>{p.followers}</div><div style={{ fontSize: 12, color: '#737373', marginTop: 4 }}>followers</div></div>
                <div><div style={{ fontFamily: 'var(--font-geist-sans)', fontSize: 24, fontWeight: 600, letterSpacing: '-0.4px' }}>{p.engagement}</div><div style={{ fontSize: 12, color: '#737373', marginTop: 4 }}>engagement</div></div>
                <div><div style={{ fontFamily: 'var(--font-geist-sans)', fontSize: 24, fontWeight: 600, letterSpacing: '-0.4px' }}>{p.reach}</div><div style={{ fontSize: 12, color: '#737373', marginTop: 4 }}>est. reach</div></div>
                <div><div style={{ fontFamily: 'var(--font-geist-sans)', fontSize: 24, fontWeight: 600, letterSpacing: '-0.4px' }}>{p.posts}</div><div style={{ fontSize: 12, color: '#737373', marginTop: 4 }}>posts</div></div>
              </div>
              <div style={{ marginBottom: 32 }}>
                <div style={{ fontSize: 13, color: '#737373', marginBottom: 8 }}>Audience</div>
                <div style={{ fontSize: 17, color: '#0a0a0a' }}>{p.audience}</div>
              </div>
              <CreatorProfileActions name={p.name} />
            </div>
          </div>
        </div>
      </section>

      <section className="tile tile-parchment">
        <div className="container">
          <h2 style={{ fontFamily: 'var(--font-geist-sans)', fontSize: 36, fontWeight: 600, letterSpacing: '-0.7px', margin: '0 0 32px' }}>Why this match</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {[
              { h: 'Visual palette', v: '94%', p: 'Warm cream, oxblood, soft sage. Same low-saturation editorial mood as monvignoble.fr.' },
              { h: 'Voice register', v: '97%', p: "Sensory, restrained, never bro-y. \u201cSent l'\u00e9corce mouill\u00e9e\u201d energy." },
              { h: 'Audience overlap', v: '89%', p: '42% of followers buy independent wine; 31% live in your delivery zone.' },
            ].map((s, i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 14, padding: 24 }}>
                <div style={{ fontFamily: 'var(--font-geist-mono)', fontSize: 13, color: '#7c3aed', marginBottom: 8 }}>{s.v}</div>
                <h3 style={{ margin: '0 0 12px', fontFamily: 'var(--font-geist-sans)', fontSize: 20, fontWeight: 600 }}>{s.h}</h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5, color: '#525252' }}>{s.p}</p>
              </div>
            ))}
          </div>

          <h2 style={{ fontFamily: 'var(--font-geist-sans)', fontSize: 36, fontWeight: 600, letterSpacing: '-0.7px', margin: '64px 0 32px' }}>Similar creators</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {similar.map((r) => (
              <Link key={r.id} href={`/creator/${r.id}`} style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 14, overflow: 'hidden', cursor: 'pointer', textDecoration: 'none', color: 'inherit' }}>
                <div style={{ aspectRatio: '4/5', position: 'relative' }}>
                  <CreatorImage src={r.img} bg={r.bg} alt={r.name} mode="tall" />
                </div>
                <div style={{ padding: 16 }}>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{r.name}</div>
                  <div style={{ fontSize: 13, color: '#737373', fontFamily: 'var(--font-geist-mono)' }}>{r.handle}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
