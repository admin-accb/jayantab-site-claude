import { useState } from 'react';
import SectionTitle from '../components/SectionTitle.jsx';
import InviteForm from '../components/InviteForm.jsx';
import { speakingIntro, themes, pastTalks, formats, organiserBio } from '../content/speaking.js';

function Talk({ talk, onInvite }) {
  return (
    <article className="talk">
      <h3>{talk.title}</h3>
      <p>{talk.summary}</p>
      <div className="talk-meta">
        <div>
          <h4 className="label">Audiences take away</h4>
          <ul>{talk.takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div>
          <h4 className="label">Suits</h4>
          <p>{talk.audiences.join(' · ')}</p>
          <h4 className="label">Formats</h4>
          <p>{talk.formats.join(' · ')}</p>
        </div>
      </div>
      <button className="btn btn-small" onClick={() => onInvite(talk.title)}>Invite on this topic →</button>
    </article>
  );
}

export default function Speaking() {
  const [filter, setFilter] = useState('all');
  const [preselect, setPreselect] = useState('');
  const [copied, setCopied] = useState(false);

  const invite = (title) => {
    setPreselect(title);
    document.getElementById('invite')?.scrollIntoView({ behavior: 'smooth' });
  };
  const copyBio = async () => {
    try { await navigator.clipboard.writeText(organiserBio); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ }
  };
  const shown = filter === 'all' ? themes : themes.filter((t) => t.id === filter);

  return (
    <>
      <section className="section prose-page speaking-intro">
        <SectionTitle kicker={speakingIntro.kicker} title={speakingIntro.title} as="h1" />
        <p className="lead-text">{speakingIntro.lead}</p>
        <p className="approach">{speakingIntro.approach}</p>
        <button className="btn" onClick={() => invite('')}>Invite me to speak</button>
      </section>

      <section className="section">
        <div className="theme-filter" role="tablist" aria-label="Filter talks by theme">
          <button role="tab" aria-selected={filter === 'all'} className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All themes</button>
          {themes.map((t) => (
            <button key={t.id} role="tab" aria-selected={filter === t.id} className={filter === t.id ? 'active' : ''} onClick={() => setFilter(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
        {shown.map((t, i) => (
          <div key={t.id} className="theme">
            <header className="theme-head">
              <p className="kicker">Theme {String(themes.indexOf(t) + 1).padStart(2, '0')}</p>
              <h2 className="theme-title">{t.label}</h2>
              <p>{t.summary}</p>
            </header>
            <div className="talks">
              {t.talks.map((k) => <Talk key={k.title} talk={k} onInvite={invite} />)}
            </div>
            {i < shown.length - 1 && <hr className="rule inner" />}
          </div>
        ))}
      </section>

      <section className="section split">
        <div className="split-left">
          <SectionTitle kicker="How I can contribute." title="Formats" />
          <dl className="formats">
            {formats.map((f) => (
              <div key={f.title}><dt className="label">{f.title}</dt><dd>{f.text}</dd></div>
            ))}
          </dl>
        </div>
        <div className="split-right">
          <SectionTitle kicker="Recent talks." title="Past talks" />
          <ul className="past-talks">
            {pastTalks.map((p) => (
              <li key={p.title}>
                <p className="kicker">{p.date}</p>
                <h3>{p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer">{p.title}</a> : p.title}</h3>
                <p>{p.host}<br /><span className="muted">{p.audience}</span></p>
              </li>
            ))}
          </ul>
          <h3 className="label">For organisers: short biography</h3>
          <p className="bio-box">{organiserBio}</p>
          <button className="btn btn-small" onClick={copyBio}>{copied ? 'Copied ✓' : 'Copy biography'}</button>
        </div>
      </section>

      <section id="invite" className="section">
        <SectionTitle kicker="Invite to speak." title="Invitation" />
        <p className="narrow-text">Tell me a little about the event. Dates, audience and format help me reply quickly; nothing here is binding.</p>
        <InviteForm preselect={preselect} />
      </section>
    </>
  );
}
