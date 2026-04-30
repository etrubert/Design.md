'use client';

import { FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowIcon } from '@/components/icons';

export default function SignInPage() {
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
        <h1 style={{ fontFamily: 'var(--font-geist-sans)', fontSize: 36, fontWeight: 600, letterSpacing: '-0.7px', textAlign: 'center', margin: '0 0 12px' }}>Welcome back.</h1>
        <p style={{ textAlign: 'center', color: '#525252', marginBottom: 32 }}>Sign in to your shortlists.</p>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <input type="email" placeholder="you@brand.fr" className="form-field" />
          <input type="password" placeholder="Password" className="form-field" />
          <button type="submit" className="btn btn-primary" style={{ width: '100%', height: 48 }}>Sign in<ArrowIcon /></button>
        </form>
        <p style={{ textAlign: 'center', marginTop: 24, color: '#525252' }}>
          No account? <Link href="/signup" style={{ color: '#7c3aed' }}>Start free</Link>
        </p>
      </div>
    </section>
  );
}
