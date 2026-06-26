'use client';

import { useState } from 'react';
import { submitForm } from '@/lib/submitForm';

/** Newsletter signup with real submission + status states. */
export default function NewsletterForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');

  if (status === 'done') {
    return (
      <div
        style={{
          padding: '32px',
          background: 'rgba(201,168,76,.06)',
          border: '1px solid rgba(201,168,76,.2)',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--fd), serif',
            fontSize: '28px',
            fontWeight: 300,
            marginBottom: '8px',
          }}
        >
          You are on the list.{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>See you in July.</em>
        </div>
        <div style={{ fontSize: '13px', color: 'var(--muted)' }}>
          We will email you when the first article goes live.
        </div>
      </div>
    );
  }

  return (
    <form
      className="nl-form"
      onSubmit={async (e) => {
        e.preventDefault();
        const email = new FormData(e.currentTarget).get('email') as string;
        setStatus('loading');
        const res = await submitForm({ email, list: 'Blog newsletter' }, 'New newsletter signup — MysticYug');
        if (res.ok) setStatus('done');
        else {
          setError(res.error);
          setStatus('error');
        }
      }}
    >
      <label className="nl-label" htmlFor="nl-email">
        Your email address
      </label>
      <div className="nl-row">
        <input
          className="nl-input"
          type="email"
          id="nl-email"
          name="email"
          placeholder="you@company.com"
          required
        />
        <button className="nl-btn" type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Sending…' : 'Notify Me →'}
        </button>
      </div>
      {status === 'error' ? (
        <p className="nl-note" role="alert" style={{ color: '#E08A6E' }}>
          {error}
        </p>
      ) : (
        <p className="nl-note">Join the list. First article drops July 2026. No spam, ever.</p>
      )}
    </form>
  );
}
