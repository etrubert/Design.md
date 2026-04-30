'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PORTRAITS, PLATFORMS, PLATFORM_COLORS } from '@/data/creators';
import { ArrowIcon, BookmarkIcon, BookmarkedIcon } from './icons';
import CreatorImage from './CreatorImage';

export default function ResultsView() {
  const [filter, setFilter] = useState('All');
  const [saved, setSaved] = useState<Set<number>>(new Set([0, 2]));
  const [density, setDensity] = useState<'row' | 'card'>('row');

  const toggleSaved = (i: number) => {
    setSaved((prev) => {
      const n = new Set(prev);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  };

  const filtered = filter === 'All' ? PORTRAITS : PORTRAITS.filter((r) => r.platform === filter);

  return (
    <section className="tile tile-light">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow"><span className="eyebrow-dot" />What you&apos;ll see</span>
          <h2>Every match comes with a reason.</h2>
          <p>147 creators, ranked by aesthetic fit &mdash; not by follower count. Filter by platform, save with one tap, export your shortlist when you&apos;re ready.</p>
        </div>

        <div className="results-frame">
          <div className="results-subnav">
            <span className="label">Results</span>
            <span className="count">{filtered.length} creators &middot; monvignoble.fr</span>
            <span style={{ flex: 1 }} />
            <button className="btn btn-dark" style={{ marginRight: 8 }} onClick={() => setDensity(density === 'row' ? 'card' : 'row')}>
              {density === 'row' ? 'Cards' : 'Rows'}
            </button>
            <button className="btn btn-dark">Export shortlist</button>
          </div>

          <div className="filter-bar">
            {PLATFORMS.map((p) => (
              <button
                key={p.name}
                className={`chip ${filter === p.name ? 'active' : ''}`}
                onClick={() => setFilter(p.name)}
              >
                {p.color && <span className="chip-dot" style={{ background: p.color }} />}
                {p.name}
              </button>
            ))}
            <span style={{ flex: 1 }} />
            <button className="chip">10k&ndash;100k followers</button>
            <button className="chip">France</button>
            <button className="chip">+ Add filter</button>
          </div>

          {density === 'row' ? (
            filtered.map((r) => {
              const idx = PORTRAITS.indexOf(r);
              return (
                <Link href={`/creator/${r.id}`} key={r.id} className="result-row" style={{ cursor: 'pointer', textDecoration: 'none', color: 'inherit' }}>
                  <div className="avatar">
                    <CreatorImage src={r.img} bg={r.bg} alt={r.name} mode="avatar" />
                  </div>
                  <div className="creator-id">
                    <div className="name">{r.name}</div>
                    <div className="handle">{r.handle}</div>
                  </div>
                  <div className="platform-row">
                    <span className="platform-badge">
                      <span className="chip-dot" style={{ background: PLATFORM_COLORS[r.platform] }} />
                      {r.platform}
                    </span>
                    <span className="niche-tag">{r.niche}</span>
                  </div>
                  <div className="metric-cell"><div className="value">{r.followers}</div><div className="label">followers</div></div>
                  <div className="metric-cell"><div className="value">{r.engagement}</div><div className="label">engagement</div></div>
                  <div className="metric-cell"><div className="value">{r.reach}</div><div className="label">est. reach</div></div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }} onClick={(e) => e.preventDefault()}>
                    <span className="match-pill">{r.match}% match</span>
                    <button
                      className={`icon-btn ${saved.has(idx) ? 'saved' : ''}`}
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleSaved(idx); }}
                    >
                      {saved.has(idx) ? <BookmarkedIcon /> : <BookmarkIcon />}
                    </button>
                  </div>
                </Link>
              );
            })
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, padding: 24 }}>
              {filtered.map((r) => {
                const idx = PORTRAITS.indexOf(r);
                return (
                  <Link href={`/creator/${r.id}`} key={r.id} style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 14, overflow: 'hidden', cursor: 'pointer', textDecoration: 'none', color: 'inherit' }}>
                    <div style={{ aspectRatio: '4/5', position: 'relative' }}>
                      <CreatorImage src={r.img} bg={r.bg} alt={r.name} mode="tall" />
                    </div>
                    <div style={{ padding: 20 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                        <div>
                          <div className="t-body-strong">{r.name}</div>
                          <div className="t-caption" style={{ color: '#737373', fontFamily: 'var(--font-geist-mono)' }}>{r.handle}</div>
                        </div>
                        <span className="match-pill" style={{ padding: '4px 10px' }}>{r.match}%</span>
                      </div>
                      <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
                        <span className="platform-badge">
                          <span className="chip-dot" style={{ background: PLATFORM_COLORS[r.platform] }} />
                          {r.platform}
                        </span>
                        <span className="niche-tag">{r.niche}</span>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, paddingTop: 16, borderTop: '1px solid #f5f5f5' }}>
                        <div><div style={{ fontFamily: 'var(--font-geist-sans)', fontSize: 18, fontWeight: 600 }}>{r.followers}</div><div style={{ fontSize: 11, color: '#737373' }}>followers</div></div>
                        <div><div style={{ fontFamily: 'var(--font-geist-sans)', fontSize: 18, fontWeight: 600 }}>{r.engagement}</div><div style={{ fontSize: 11, color: '#737373' }}>engagement</div></div>
                        <div><div style={{ fontFamily: 'var(--font-geist-sans)', fontSize: 18, fontWeight: 600 }}>{r.reach}</div><div style={{ fontSize: 11, color: '#737373' }}>reach</div></div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {saved.size > 0 && (
          <div className="sticky-bar visible" style={{ position: 'sticky', bottom: 24, marginTop: 32 }}>
            <span className="count">{saved.size} creator{saved.size === 1 ? '' : 's'} selected</span>
            <span style={{ flex: 1 }} />
            <button className="btn btn-ghost" style={{ height: 40, fontSize: 14, padding: '0 18px' }} onClick={() => setSaved(new Set())}>Clear</button>
            <button className="btn btn-primary" style={{ height: 40, fontSize: 14, padding: '0 18px' }}>
              Export shortlist<ArrowIcon />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
