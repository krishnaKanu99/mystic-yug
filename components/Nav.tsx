'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/case-studies/', label: 'Case Studies' },
  { href: '/about/', label: 'About' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contact/', label: 'Contact' },
];

export default function Nav() {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // normalise pathname so `/services` and `/services/` both match
  const isActive = (href: string) => {
    const norm = (p: string) => (p !== '/' ? p.replace(/\/$/, '') : p);
    return norm(pathname) === norm(href);
  };

  return (
    <>
      <nav className={`nav${stuck ? ' stuck' : ''}`}>
        <Link className="logo" href="/">
          Mystic<span>Yug</span>
        </Link>

        <ul className="nav-links-wrap">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link className={isActive(l.href) ? 'active' : ''} href={l.href}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link className="nav-cta-btn" href="/contact/">
          Start the Conversation
        </Link>

        <button
          className="ham"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
            {l.label}
          </Link>
        ))}
        <Link
          className="nav-cta-btn"
          href="/contact/"
          onClick={() => setMenuOpen(false)}
          style={{ display: 'inline-block' }}
        >
          Start the Conversation
        </Link>
      </div>
    </>
  );
}
