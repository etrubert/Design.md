'use client';

import { useRouter } from 'next/navigation';
import { BackIcon } from './icons';

export default function PageHeader({
  eyebrow,
  title,
  sub,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  dark?: boolean;
}) {
  const router = useRouter();

  return (
    <section className={`tile ${dark ? 'tile-dark' : 'tile-parchment'}`} style={{ paddingTop: 64, paddingBottom: 64 }}>
      <div className="container">
        <button
          className="btn btn-ghost"
          style={{ marginBottom: 32, height: 36, fontSize: 13, padding: '0 14px' }}
          onClick={() => router.back()}
        >
          <BackIcon />Back
        </button>
        <span
          className="eyebrow"
          style={dark ? { background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: '#a3a3a3' } : undefined}
        >
          <span className="eyebrow-dot" />
          {eyebrow}
        </span>
        <h1
          style={{
            margin: '20px 0 16px',
            fontFamily: 'var(--font-geist-sans, Geist)',
            fontSize: 56,
            fontWeight: 600,
            letterSpacing: '-1.2px',
            lineHeight: 1.05,
            color: dark ? '#fafafa' : '#0a0a0a',
          }}
        >
          {title}
        </h1>
        {sub && (
          <p style={{ margin: 0, fontSize: 20, color: dark ? '#a3a3a3' : '#525252', fontWeight: 300, maxWidth: 720 }}>
            {sub}
          </p>
        )}
      </div>
    </section>
  );
}
