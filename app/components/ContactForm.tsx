'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { sendMessage, type ContactState } from '@/app/actions/contact';

const initial: ContactState = { status: 'idle', message: '' };

function SendButton() {
  const { pending } = useFormStatus();
  return (
    <button className="note__send" type="submit" disabled={pending}>
      {pending ? 'Sending' : 'Send it'}
      <span aria-hidden="true">{pending ? '···' : '→'}</span>
    </button>
  );
}

export default function ContactForm() {
  const [state, action] = useFormState(sendMessage, initial);

  return (
    <div className="note">
      <form className="note__form" action={action}>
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
          <SendButton />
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
