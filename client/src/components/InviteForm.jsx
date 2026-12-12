import { useEffect, useState } from 'react';
import { themes } from '../content/speaking.js';

const allTalks = themes.flatMap((t) => t.talks.map((k) => k.title));

// Speaking invitation form. Sends to the same /api/contact endpoint with kind "speaking".
// `preselect` fills the topic when a visitor clicks "Invite on this topic".
export default function InviteForm({ preselect = '' }) {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const [topic, setTopic] = useState(preselect);
  useEffect(() => { if (preselect) setTopic(preselect); }, [preselect]);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = { ...Object.fromEntries(new FormData(form)), kind: 'speaking' };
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
      setTopic('');
      setStatus('sent');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <p className="form-success">
        Thank you — your invitation has been sent. I read every message personally and will reply as soon as I can.
      </p>
    );
  }

  return (
    <form className="contact-form invite-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          <span className="field-label">Your name</span>
          <input name="name" type="text" autoComplete="name" maxLength={200} />
        </label>
        <label>
          <span className="field-label">Email *</span>
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
      </div>
      <div className="form-row">
        <label>
          <span className="field-label">Organisation</span>
          <input name="organisation" type="text" autoComplete="organization" maxLength={200} />
        </label>
        <label>
          <span className="field-label">Event name</span>
          <input name="event" type="text" maxLength={200} />
        </label>
      </div>
      <div className="form-row">
        <label>
          <span className="field-label">Date(s)</span>
          <input name="eventDate" type="text" placeholder="e.g. March 2027, or flexible" maxLength={200} />
        </label>
        <label>
          <span className="field-label">Location</span>
          <input name="location" type="text" placeholder="City, or online" maxLength={200} />
        </label>
      </div>
      <div className="form-row">
        <label>
          <span className="field-label">Topic</span>
          <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option value="">Open / to discuss</option>
            {allTalks.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
        <label>
          <span className="field-label">Format</span>
          <select name="format" defaultValue="">
            <option value="">To discuss</option>
            <option>Keynote or lecture</option>
            <option>Seminar or workshop</option>
            <option>Panel or conversation</option>
            <option>Online talk</option>
          </select>
        </label>
      </div>
      <label>
        <span className="field-label">Audience (who, and roughly how many)</span>
        <input name="audience" type="text" maxLength={300} />
      </label>
      <label>
        <span className="field-label">Message *</span>
        <textarea name="message" rows={4} required maxLength={5000} placeholder="Anything else I should know" />
      </label>
      <input name="website" type="text" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      {status === 'error' && <p className="form-error">{error}</p>}
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send invitation'}
      </button>
    </form>
  );
}
