import './pricing.css';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Transparent monthly retainers — Starter, Growth and Scale. No lock-in, 90-day confidence guarantee. Performance marketing by Krishna Kanu, Mumbai.',
  alternates: { canonical: '/pricing/' },
};

const PLANS = [
  {
    name: 'Starter',
    price: '₹25,000',
    period: '/ month',
    tagline: 'One channel, done properly.',
    featured: false,
    features: [
      'Single channel — Google Ads or Meta Ads',
      'Full tracking + conversion setup',
      'Live performance dashboard',
      'Monthly reporting & review call',
      'No lock-in contract',
    ],
    cta: 'Start with Starter',
  },
  {
    name: 'Growth',
    price: '₹60,000',
    period: '/ month',
    tagline: 'Ads + SEO, compounding together.',
    featured: true,
    features: [
      'Full funnel — Paid Ads + SEO',
      'Technical + on-page SEO',
      'CRM integration & attribution',
      'Bi-weekly strategy + reporting',
      'Landing page & creative direction',
      'No lock-in contract',
    ],
    cta: 'Choose Growth',
  },
  {
    name: 'Scale',
    price: '₹1,20,000',
    period: '/ month',
    tagline: 'The full system, on autopilot.',
    featured: false,
    features: [
      'Everything in Growth',
      '2 custom AI automation workflows / month',
      'Weekly AI-generated SEO strategy',
      'Priority execution & WhatsApp access',
      'Quarterly compounding roadmap',
    ],
    cta: 'Scale Up',
  },
];

export default function PricingPage() {
  return (
    <div className="page-pricing">
      <main>
        <section className="pg-hero">
          <div className="eyebrow rv">Pricing</div>
          <h1 className="pg-title rv">
            Honest retainers. <em>No surprises.</em>
          </h1>
          <p className="pg-sub rv">
            One consultant who builds and runs everything personally — no juniors, no handoffs. Pick
            the scope that fits where you are. Move up whenever you&apos;re ready.
          </p>
        </section>

        <section className="plans-sec">
          <div className="plans-grid">
            {PLANS.map((p) => (
              <div className={`plan rv${p.featured ? ' featured' : ''}`} key={p.name}>
                {p.featured && <div className="plan-badge">Most Popular</div>}
                <div className="plan-name">{p.name}</div>
                <div className="plan-price">
                  {p.price}
                  <span>{p.period}</span>
                </div>
                <div className="plan-tagline">{p.tagline}</div>
                <ul className="plan-feats">
                  {p.features.map((f) => (
                    <li key={f}>
                      <span className="plan-tick" aria-hidden="true">
                        ✦
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link className={p.featured ? 'plan-btn plan-btn-g' : 'plan-btn'} href="/contact/">
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>

          <div className="pricing-note rv">
            <strong>90-day confidence guarantee.</strong> No lock-in on any plan. If the results
            aren&apos;t there after 90 days, you walk away with no penalty. Ad spend is separate and
            always yours to control.
          </div>
        </section>

        <section className="cta-band">
          <div className="cta-ey">Not sure which fits?</div>
          <h2 className="cta-h">
            Get a free audit <em>before you spend a rupee.</em>
          </h2>
          <p className="cta-sub">
            One honest 30-minute call. I&apos;ll tell you exactly what you need — and what you
            don&apos;t.
          </p>
          <Link className="btn-dk" href="/contact/">
            Book a Free Strategy Call
          </Link>
        </section>
      </main>
    </div>
  );
}
