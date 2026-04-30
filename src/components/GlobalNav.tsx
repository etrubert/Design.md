'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowIcon } from './icons';

export default function GlobalNav() {
  const pathname = usePathname();

  return (
    <nav className="nav-global">
      <div className="container">
        <Link className="wordmark" href="/">
          <span className="wordmark-dot" />
          Matchfluence
        </Link>
        <div className="nav-links">
          <Link className={`nav-link${pathname === '/how' ? ' active' : ''}`} href="/how">
            How it works
          </Link>
          <Link className={`nav-link${pathname === '/discover' ? ' active' : ''}`} href="/discover">
            Discover
          </Link>
          <Link className={`nav-link${pathname === '/pricing' ? ' active' : ''}`} href="/pricing">
            Pricing
          </Link>
          <Link className={`nav-link${pathname === '/manifesto' ? ' active' : ''}`} href="/manifesto">
            Manifesto
          </Link>
        </div>
        <div className="nav-actions">
          <Link className="nav-link" href="/signin">Sign in</Link>
          <Link className="btn btn-primary" href="/signup" style={{ height: 40, padding: '0 18px', fontSize: 15 }}>
            Try free<ArrowIcon />
          </Link>
        </div>
      </div>
    </nav>
  );
}
