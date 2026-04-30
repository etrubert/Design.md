import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { ArrowIcon } from '@/components/icons';

export default async function CatchAllPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const title = slug
    .join(' ')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <>
      <PageHeader
        eyebrow={slug[slug.length - 1].replace(/-/g, ' ')}
        title={title}
        sub={"Coming soon \u2014 the page exists, the content is being written."}
      />
      <section className="tile tile-light">
        <div className="container" style={{ maxWidth: 720, margin: '0 auto' }}>
          <p style={{ fontSize: 18, color: '#525252', lineHeight: 1.6 }}>
            This page is under construction. The structural shell, type ladder, and tile rhythm match the rest of Matchfluence &mdash; content rolls in as the team writes it.
          </p>
          <div style={{ marginTop: 48, display: 'flex', gap: 12 }}>
            <Link className="btn btn-primary" href="/">Back to home<ArrowIcon /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
