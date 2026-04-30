import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="wordmark" href="/">
              <span className="wordmark-dot" />
              Matchfluence
            </Link>
            <p>Editorial creator discovery for brands that read their own feed.</p>
          </div>
          <div className="footer-col">
            <h4>Product</h4>
            <Link href="/discover">Discover</Link>
            <Link href="/shortlists">Shortlists</Link>
            <Link href="/how">Methodology</Link>
            <Link href="/changelog">Changelog</Link>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <Link href="/manifesto">Manifesto</Link>
            <Link href="/careers">Careers</Link>
            <Link href="/press">Press</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h4>Resources</h4>
            <Link href="/brief-library">Brief library</Link>
            <Link href="/editorial-guide">Editorial guide</Link>
            <Link href="/api-docs">API docs</Link>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/cookies">Cookies</Link>
            <Link href="/imprint">Imprint</Link>
          </div>
        </div>
        <div className="footer-legal">
          <span>&copy; 2026 Matchfluence SAS &middot; Paris, France</span>
          <span>Built quiet, on purpose.</span>
        </div>
      </div>
    </footer>
  );
}
