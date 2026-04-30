'use client';

import { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import { ArrowIcon } from '@/components/icons';

export default function ContactPage() {
  const router = useRouter();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert("Sent. We'll be in touch within 24h.");
    router.push('/');
  };

  return (
    <>
      <PageHeader eyebrow="Contact" title="Talk to a real human." sub="We answer in under 24h, written by the same team that reads every match." />
      <section className="tile tile-light">
        <div className="container" style={{ maxWidth: 560, margin: '0 auto' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <input type="text" placeholder="Your name" className="form-field" />
            <input type="email" placeholder="you@brand.fr" className="form-field" />
            <input type="text" placeholder="Your brand" className="form-field" />
            <textarea placeholder="What can we help you find?" rows={6} className="form-field" />
            <button type="submit" className="btn btn-primary" style={{ height: 48 }}>Send<ArrowIcon /></button>
          </form>
        </div>
      </section>
    </>
  );
}
