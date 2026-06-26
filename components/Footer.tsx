import Link from 'next/link';
import { SITE, waLink } from '@/lib/site';

export default function Footer() {
  return (
    <footer>
      <div className="ft-grid">
        <div>
          <div className="ft-logo">
            Mystic<span>Yug</span>
          </div>
          <div className="ft-tagline">
            Ancient wisdom.
            <br />
            AI precision.
            <br />
            Revenue that compounds.
          </div>
        </div>

        <div>
          <div className="ft-h">Navigate</div>
          <ul className="ft-ul">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/services/">Services</Link></li>
            <li><Link href="/pricing/">Pricing</Link></li>
            <li><Link href="/case-studies/">Case Studies</Link></li>
            <li><Link href="/about/">About</Link></li>
            <li><Link href="/blog/">Blog</Link></li>
            <li><Link href="/contact/">Contact</Link></li>
          </ul>
        </div>

        <div>
          <div className="ft-h">Contact</div>
          <ul className="ft-ul">
            <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><a href={`tel:${SITE.phoneE164}`}>Call: {SITE.phone}</a></li>
            <li>
              <a href={waLink()} target="_blank" rel="noreferrer">
                WhatsApp: {SITE.phone}
              </a>
            </li>
            <li>
              <a href={SITE.social.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
          <div style={{ marginTop: 24 }}>
            <div className="ft-h" style={{ marginBottom: 8 }}>Based in</div>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noreferrer"
              style={{ fontSize: 12, color: 'var(--muted)', textDecoration: 'none' }}
            >
              {SITE.address.label}
            </a>
          </div>
        </div>
      </div>

      <div className="ft-bot">
        <div className="ft-copy">© 2026 MysticYug. All rights reserved.</div>
        <a className="ft-email" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
      </div>
    </footer>
  );
}
