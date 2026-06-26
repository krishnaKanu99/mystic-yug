import Link from 'next/link';
import './not-found.css';

export default function NotFound() {
  return (
    <main className="page-404">
      <div className="nf-glow" aria-hidden="true" />
      <div className="nf-eyebrow">Lost the trail</div>
      <h1 className="nf-title">
        <span className="nf-num">404</span>
        <span className="nf-em">This path leads nowhere.</span>
      </h1>
      <p className="nf-sub">
        The page you are looking for has moved, or never existed. Let&apos;s get you back on the
        map.
      </p>
      <div className="nf-btns">
        <Link className="nf-btn-g" href="/">
          Back to Home
        </Link>
        <Link className="nf-btn-o" href="/contact/">
          Book a Free Audit
        </Link>
      </div>
    </main>
  );
}
