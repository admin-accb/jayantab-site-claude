import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || 'Something went wrong.');
      form.reset();
      setStatus('sent');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return <p className="form-success">Thank you — your message has been sent.</p>;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          <span className="sr-only">Name</span>
          <input name="name" type="text" placeholder="Name" autoComplete="name" maxLength={200} />
        </label>
        <label>
          <span className="sr-only">Email (required)</span>
          <input name="email" type="email" placeholder="Email*" autoComplete="email" required maxLength={200} />
        </label>
      </div>
      <label>
        <span className="sr-only">Message (required)</span>
        <textarea name="message" rows={3} placeholder="Message*" required maxLength={5000} />
      </label>
      {/* Honeypot: hidden from people, filled in by spam bots */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      {status === 'error' && <p className="form-error">{error}</p>}
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Submit'}
      </button>
    </form>
  );
}
