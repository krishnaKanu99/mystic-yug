import { SITE } from './site';

export type SubmitResult = { ok: true } | { ok: false; error: string };

/**
 * Sends a form payload to the admin inbox (SITE.adminEmail).
 *
 *  - If a Web3Forms key is configured, POSTs to their API (works on a fully
 *    static site — no backend needed). The submission is delivered to the
 *    email the access key was registered with, so create the key using
 *    SITE.adminEmail. The visitor's email is set as reply-to so you can reply
 *    to the lead directly. Get a free key at https://web3forms.com.
 *  - Otherwise falls back to opening the user's email client addressed to the
 *    admin inbox, so the form is never a dead end.
 */
export async function submitForm(
  data: Record<string, string>,
  subject: string
): Promise<SubmitResult> {
  if (SITE.web3formsKey) {
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: SITE.web3formsKey,
          subject,
          from_name: `${SITE.name} website`,
          // Web3Forms uses an `email` field as the reply-to address.
          replyto: data.email || SITE.adminEmail,
          ...data,
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) return { ok: true };
      return { ok: false, error: json.message || 'Something went wrong. Please try again.' };
    } catch {
      return { ok: false, error: 'Network error. Please try again or email us directly.' };
    }
  }

  // Fallback: compose an email to the admin inbox.
  const body = Object.entries(data)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');
  const href = `mailto:${SITE.adminEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  if (typeof window !== 'undefined') window.location.href = href;
  return { ok: true };
}
