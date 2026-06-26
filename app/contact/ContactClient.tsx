'use client';

import './contact.css';
import { useState } from 'react';
import { SITE, waLink } from '@/lib/site';
import { submitForm } from '@/lib/submitForm';

const FAQS = [
  {
    q: 'Is the audit really free?',
    a: 'Yes. 30 minutes, no charge, no obligation. I look at your current marketing and tell you honestly what is working and what is not. If we are a good fit after that, I will share a proposal. If not, you walk away with the audit notes — no cost.',
  },
  {
    q: 'What industries do you work with?',
    a: 'Any brand that is serious about growth — Healthcare, D2C, B2B, Education, Real Estate, Institutions, or any other vertical. I do not restrict myself to a niche. What matters is not the industry — it is whether you are committed to building something that lasts and whether the brief is strong enough to work with.',
  },
  {
    q: 'Do you outsource any of the work?',
    a: 'No. Every campaign I take on, I personally build, monitor, and optimise. There are no juniors running your account while I disappear after onboarding. That is rare in this industry and it is a non-negotiable part of how I work.',
  },
  {
    q: 'What is the minimum engagement?',
    a: 'The Starter plan (₹25K/month) is a single channel — Google Ads or Meta Ads. There is no lock-in contract. If results are not there after 90 days, you walk away with no penalty. I offer this because I am confident in the system.',
  },
  {
    q: 'How quickly can campaigns go live?',
    a: 'Within 7 days of sign-off on the strategy. This includes campaign setup, tracking, creative briefing, and dashboard access. I move fast because slow onboarding costs you money.',
  },
  {
    q: 'What about the AI automation and CRM?',
    a: 'The AI SEO report generator and the custom CRM tool are currently in development and available to select clients. If you are on the Scale plan (₹1.2L/month), you get two custom AI workflows per month. The CRM will be available as a standalone product when it launches.',
  },
];

const CHANNELS = [
  { icon: '✉', label: 'Email', value: SITE.email, href: `mailto:${SITE.email}`, small: false, blank: false },
  { icon: '☎', label: 'Call', value: SITE.phone, href: `tel:${SITE.phoneE164}`, small: false, blank: false },
  { icon: 'WA', label: 'WhatsApp', value: SITE.phone, href: waLink(), small: false, blank: true },
  { icon: 'in', label: 'LinkedIn', value: 'Krishna Kanu', href: SITE.social.linkedin, small: false, blank: true },
  { icon: 'MUM', label: 'Location', value: SITE.address.label, href: SITE.mapsUrl, small: true, blank: true },
];

const STEPS = [
  ['01', <>I reply within <strong>24 hours</strong> to confirm the call and send a short pre-call questionnaire.</>],
  ['02', <><strong>30-minute call.</strong> I audit your current setup — ads, SEO, funnel — and ask the right questions.</>],
  ['03', <>Within 48 hours, I send a <strong>written audit summary</strong> — what&apos;s working, what isn&apos;t, what&apos;s possible.</>],
  ['04', <>If we&apos;re a fit, I share a proposal. If not, <strong>the audit is yours</strong> — no cost, no obligation.</>],
] as const;

export default function ContactClient() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(
      [...fd.entries()].map(([k, v]) => [k, String(v)])
    ) as Record<string, string>;
    setStatus('loading');
    const res = await submitForm(data, `New audit request — ${data.name || 'Website'}`);
    if (res.ok) setStatus('done');
    else {
      setError(res.error);
      setStatus('error');
    }
  };

  return (
    <div className="page-contact">
      <main>
        <div className="contact-wrap">
          <div className="contact-left">
            <div>
              <div className="eyebrow rv">Get in Touch</div>
              <h1 className="contact-title rv">
                Let&apos;s talk about
                <br />
                <em>your growth.</em>
              </h1>
              <p className="contact-body rv">
                30-minute free audit. I will look at your current marketing honestly — ads, SEO,
                funnel — and tell you <strong>exactly where the leaks are</strong> and what is
                possible for your business. No pitch. No obligation. No deck.
              </p>

              <div className="channels rv">
                {CHANNELS.map((c) => (
                  <a
                    key={c.label}
                    className="channel"
                    href={c.href}
                    {...(c.blank ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    <div className="ch-icon" style={c.small ? { fontSize: 9 } : undefined} aria-hidden="true">
                      {c.icon}
                    </div>
                    <div>
                      <div className="ch-label">{c.label}</div>
                      <div className="ch-value">{c.value}</div>
                    </div>
                    <span className="ch-arrow" aria-hidden="true">→</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="what-happens rv">
              <div className="wh-label">What happens after you reach out</div>
              <div className="wh-steps">
                {STEPS.map(([num, text]) => (
                  <div className="wh-step" key={num}>
                    <div className="wh-num">{num}</div>
                    <div className="wh-text">{text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="contact-right">
            {status !== 'done' ? (
              <>
                <div className="rv">
                  <h2 className="form-title">
                    Book your free
                    <br />
                    <em>audit call.</em>
                  </h2>
                  <p className="form-sub">
                    Fill in the details and I will get back to you within 24 hours.
                  </p>
                </div>

                <form className="rv" onSubmit={onSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="name">Your Name *</label>
                      <input className="form-input" id="name" name="name" type="text" placeholder="Krishna Kanu" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="business">Business / Brand Name</label>
                      <input className="form-input" id="business" name="business" type="text" placeholder="Your Company" />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="email">Email Address *</label>
                      <input className="form-input" id="email" name="email" type="email" placeholder="you@company.com" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="phone">Phone / WhatsApp</label>
                      <input className="form-input" id="phone" name="phone" type="tel" placeholder="+91 98765 43210" />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="industry">Industry *</label>
                    <select className="form-select form-input" id="industry" name="industry" required defaultValue="">
                      <option value="" disabled>Select your industry</option>
                      <option>Healthcare / Ayurvedic / Wellness</option>
                      <option>D2C / E-commerce Products</option>
                      <option>B2B / Enterprise</option>
                      <option>Education / EdTech</option>
                      <option>Real Estate</option>
                      <option>Trust / Institution / NGO</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="budget">Monthly Marketing Budget</label>
                      <select className="form-select form-input" id="budget" name="budget" defaultValue="">
                        <option value="" disabled>Select range</option>
                        <option>Under ₹25,000 / month</option>
                        <option>₹25,000 – ₹60,000 / month</option>
                        <option>₹60,000 – ₹1,50,000 / month</option>
                        <option>₹1,50,000+ / month</option>
                        <option>Not sure yet</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="goal">Primary Goal</label>
                      <select className="form-select form-input" id="goal" name="goal" defaultValue="">
                        <option value="" disabled>What do you need most?</option>
                        <option>More leads / bookings</option>
                        <option>Better ROAS on existing ads</option>
                        <option>SEO + organic growth</option>
                        <option>Full funnel setup from scratch</option>
                        <option>AI / automation workflows</option>
                        <option>Not sure — need an audit first</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="message">What is your biggest challenge right now?</label>
                    <textarea
                      className="form-textarea form-input"
                      id="message"
                      name="message"
                      placeholder="Tell me what is not working — high CPL, low ROAS, no leads, slow SEO growth, manual reporting... The more specific, the better."
                      rows={4}
                    />
                  </div>

                  <button type="submit" className="form-submit" disabled={status === 'loading'}>
                    {status === 'loading' ? 'Sending…' : 'Send & Book Free Audit →'}
                  </button>

                  {status === 'error' ? (
                    <p className="form-note" role="alert" style={{ color: '#E08A6E' }}>
                      {error} You can also email{' '}
                      <a href={`mailto:${SITE.email}`} style={{ color: 'var(--gold)' }}>{SITE.email}</a>.
                    </p>
                  ) : (
                    <p className="form-note">
                      I personally read and reply to every message. Usually within 24 hours.
                    </p>
                  )}
                </form>
              </>
            ) : (
              <div className="form-success" style={{ display: 'block' }} role="status">
                <div className="success-icon" aria-hidden="true">✦</div>
                <h3 className="success-title">
                  Got it.
                  <br />
                  <em>Talk soon.</em>
                </h3>
                <p className="success-body">
                  Expect a reply within 24 hours. I will send a short pre-call questionnaire so we
                  make the most of the audit.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="proof-strip">
          <div className="proof-inner">
            <div className="proof-item rv">
              <span className="proof-val">₹1.125Cr</span>
              <span className="proof-label">B2B Pipeline · One Campaign</span>
            </div>
            <div className="proof-item rv">
              <span className="proof-val">3.7×</span>
              <span className="proof-label">ROAS · Herbal Hills Healthcare</span>
            </div>
            <div className="proof-item rv">
              <span className="proof-val">717</span>
              <span className="proof-label">Call Leads at ₹34 CPL</span>
            </div>
            <div className="proof-item rv">
              <span className="proof-val">16 days</span>
              <span className="proof-label">₹43K → ₹80K D2C Revenue</span>
            </div>
          </div>
        </div>

        <section className="faq-sec">
          <div className="eyebrow rv">Common Questions</div>
          <h2
            className="rv"
            style={{
              fontFamily: 'var(--fd), serif',
              fontSize: 'clamp(28px,3.5vw,46px)',
              fontWeight: 300,
              lineHeight: 1.1,
            }}
          >
            Before you reach out,{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>here are the answers.</em>
          </h2>
          <div className="faq-grid">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div className={`faq-item rv${open ? ' open' : ''}`} key={f.q}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                  >
                    {f.q}
                    <span className="faq-q-arrow" aria-hidden="true">{open ? '×' : '+'}</span>
                  </button>
                  <div className="faq-a">{f.a}</div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
