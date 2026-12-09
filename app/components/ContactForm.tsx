'use client';

import { useState, type FormEvent } from 'react';

type ContactState = { status: 'idle' | 'ok' | 'error'; message: string };

const initial: ContactState = { status: 'idle', message: '' };
const ENDPOINT = 'https://api.web3forms.com/submit';
/* public key: it can only deliver to the inbox it was created for */
const ACCESS_KEY = 'f795cdf9-f322-4b41-a9c1-6c493919b9e2';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FALLBACK = 'That did not go through on my side. Send it again, or email me at mohamed.adel.saleh77@gmail.com.';

function SendButton({ pending }: { pending: boolean }) {
  return (
    <button className="note__send" type="submit" disabled={pending}>
      {pending ? 'Sending' : 'Send it'}
      <span aria-hidden="true">{pending ? '···' : '→'}</span>
    </button>
  );
}

export default function ContactForm() {
  const [state, setState] = useState<ContactState>(initial);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get('name') ?? '').trim();
    const email = String(fd.get('email') ?? '').trim();
    const message = String(fd.get('message') ?? '').trim();
    const trap = String(fd.get('company') ?? '').trim();

    /* a filled honeypot means a script, not a person: say nothing, send nothing */
    if (trap) return setState({ status: 'ok', message: 'Thanks, that landed.' });

    if (name.length < 2) return setState({ status: 'error', message: 'I need a name to call you by.' });
    if (!EMAIL.test(email) || email.length > 160)
      return setState({ status: 'error', message: 'That email does not look right. Check it and send again.' });
    if (message.length < 10)
      return setState({ status: 'error', message: 'Tell me a little more, ten characters at least.' });
    if (message.length > 2000)
      return setState({ status: 'error', message: 'That is over 2000 characters. Trim it and send again.' });

    setPending(true);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio note from ${name}`,
          from_name: 'Portfolio contact form',
          name,
          email,
          replyto: email,
          message,
          botcheck: '',
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data && data.success) {
        form.reset();
        setState({ status: 'ok', message: `Got it. I'll come back to you at ${email}.` });
      } else {
        setState({ status: 'error', message: FALLBACK });
      }
    } catch {
      setState({ status: 'error', message: FALLBACK });
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="note">
      <form className="note__form" onSubmit={onSubmit}>
        <p className="note__kicker hand">Or Leave a Note</p>

        <div className="note__row">
          <label className="note__field">
            <span className="hand">Your Name</span>
            <input name="name" type="text" required minLength={2} maxLength={80} autoComplete="name" />
          </label>
          <label className="note__field">
            <span className="hand">Your Email</span>
            <input name="email" type="email" required maxLength={160} autoComplete="email" />
          </label>
        </div>

        <label className="note__field note__field--wide">
          <span className="hand">What you have in mind?</span>
          <textarea name="message" rows={3} required minLength={10} maxLength={2000} />
        </label>

        <input
          className="note__trap"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="note__foot">
          <SendButton pending={pending} />
          <p className="note__hint hand">Straight to me. Nowhere else.</p>
        </div>
      </form>

      {state.status !== 'idle' ? (
        <p
          className={`note__msg note__msg--${state.status} hand`}
          role="status"
          aria-live="polite"
        >
          {state.message}
        </p>
      ) : null}
    </div>
  );
}
