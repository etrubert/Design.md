'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckIcon, ArrowIcon } from './icons';

export default function PricingSection() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section className="tile tile-light">
      <div className="container">
        <div className="section-head" style={{ textAlign: 'center', maxWidth: 720, marginLeft: 'auto', marginRight: 'auto' }}>
          <span className="eyebrow"><span className="eyebrow-dot" />Pricing</span>
          <h2>Pay for the editorial work, not the seat.</h2>
          <p>One scan, unlimited creators per shortlist. Upgrade when your brand is ready to ship at volume.</p>
          <div style={{ display: 'inline-flex', marginTop: 24, padding: 4, background: '#f7f7f8', borderRadius: 9999 }}>
            {(['monthly', 'yearly'] as const).map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                style={{
                  padding: '8px 18px',
                  border: 'none',
                  cursor: 'pointer',
                  background: billing === b ? '#fff' : 'transparent',
                  color: billing === b ? '#0a0a0a' : '#525252',
                  borderRadius: 9999,
                  fontSize: 13,
                  fontWeight: 500,
                  boxShadow: billing === b ? '0 0 0 1px #e5e5e5' : 'none',
                }}
              >
                {b === 'monthly' ? 'Monthly' : 'Yearly \u00b7 save 20%'}
              </button>
            ))}
          </div>
        </div>

        <div className="pricing-grid">
          {/* Editor */}
          <div className="tier">
            <div>
              <div className="name">Editor</div>
              <p style={{ margin: '8px 0 0', color: '#525252', fontSize: 15 }}>For solo founders running one curated brand.</p>
            </div>
            <div className="price">
              &euro;{billing === 'monthly' ? '29' : '23'}<small>/mo</small>
            </div>
            <ul className="tier-features">
              <li><CheckIcon />1 store URL</li>
              <li><CheckIcon />Up to 50 creators per shortlist</li>
              <li><CheckIcon />3 platforms (TikTok, Instagram, YouTube)</li>
              <li><CheckIcon />CSV export</li>
            </ul>
            <Link className="btn btn-secondary" style={{ width: '100%' }} href="/signup?plan=editor">Start free</Link>
          </div>

          {/* Studio */}
          <div className="tier featured">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div className="name" style={{ color: '#fafafa' }}>Studio</div>
                <p style={{ margin: '8px 0 0', color: '#a3a3a3', fontSize: 15 }}>For brand teams running 3&ndash;10 product lines.</p>
              </div>
              <span style={{ padding: '4px 10px', background: 'rgba(167,139,250,0.18)', color: '#a78bfa', borderRadius: 9999, fontSize: 12, fontWeight: 600 }}>Most chosen</span>
            </div>
            <div className="price" style={{ color: '#fafafa' }}>
              &euro;{billing === 'monthly' ? '89' : '71'}<small style={{ color: '#a3a3a3' }}>/mo</small>
            </div>
            <ul className="tier-features">
              <li><CheckIcon style={{ color: '#a78bfa' }} /><span style={{ color: '#fafafa' }}>10 store URLs</span></li>
              <li><CheckIcon style={{ color: '#a78bfa' }} /><span style={{ color: '#fafafa' }}>Unlimited creators per shortlist</span></li>
              <li><CheckIcon style={{ color: '#a78bfa' }} /><span style={{ color: '#fafafa' }}>All 5 platforms + Twitch &amp; X</span></li>
              <li><CheckIcon style={{ color: '#a78bfa' }} /><span style={{ color: '#fafafa' }}>API access &amp; brief templates</span></li>
              <li><CheckIcon style={{ color: '#a78bfa' }} /><span style={{ color: '#fafafa' }}>Direct outreach drafts</span></li>
            </ul>
            <Link className="btn btn-primary" style={{ width: '100%' }} href="/signup?plan=studio">
              Start 14-day trial<ArrowIcon />
            </Link>
          </div>

          {/* House */}
          <div className="tier">
            <div>
              <div className="name">House</div>
              <p style={{ margin: '8px 0 0', color: '#525252', fontSize: 15 }}>For agencies, holdcos, and brand groups.</p>
            </div>
            <div className="price">Talk</div>
            <ul className="tier-features">
              <li><CheckIcon />Unlimited URLs &amp; seats</li>
              <li><CheckIcon />Custom aesthetic models</li>
              <li><CheckIcon />Dedicated editorial analyst</li>
              <li><CheckIcon />SLA &amp; SSO</li>
            </ul>
            <Link className="btn btn-ghost" style={{ width: '100%' }} href="/contact">
              Book a call<ArrowIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
