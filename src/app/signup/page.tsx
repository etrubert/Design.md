'use client';

import { FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowIcon } from '@/components/icons';

export default function SignUpPage() {
  const router = useRouter();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    router.push('/discover');
  };

  return (
    <section className="tile tile-light" style={{ paddingTop: 80, paddingBottom: 96 }}>
      <div className="container" style={{ maxWidth: 440, margin: '0 auto' }}>
        <Link href="/" className="wordmark" style={{ justifyContent: 'center', marginBottom: 48, textDecoration: 'none' }}>
          <span className="wordmark-dot" />Matchfluence
        </Link>
        <h1 style={{ fontFamily: 'var(--font-geist-sans)', fontSize: 36, fontWeight: 600, letterSpacing: '-0.7px', textAlign: 'center', margin: '0 0 12px' }}>Start reading creators.</h1>
        <p style={{ textAlign: 'center', color: '#525252', marginBottom: 32 }}>14 days free. No card.</p>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <input type="text" placeholder="Your name" className="form-field" />
          <input type="email" placeholder="you@brand.fr" className="form-field" />
          <input type="text" placeholder="Your store URL" className="form-field" style={{ fontFamily: 'var(--font-geist-mono)' }} />
          <button type="submit" className="btn btn-primary" style={{ width: '100%', height: 48 }}>Create account &amp; scan<ArrowIcon /></button>
        </form>
        <p style={{ textAlign: 'center', marginTop: 24, color: '#525252' }}>
          Already a member? <Link href="/signin" style={{ color: '#7c3aed' }}>Sign in</Link>
        </p>
      </div>
    </section>
  );
}
