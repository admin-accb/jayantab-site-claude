import { useRef } from 'react';
import { Link } from 'react-router-dom';
import ContactForm from '../components/ContactForm.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import LatestEssays from '../components/LatestEssays.jsx';
import { hero, glance, credentials, research, writing, books, newBooks, projects, contact } from '../content/site.js';
import { themes, speakingIntro } from '../content/speaking.js';

function BookStrip() {
  const strip = useRef(null);
  const scroll = (dir) => {
    const el = strip.current;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };
  return (
    <div className="book-strip-wrap">
      <button className="strip-arrow left" onClick={() => scroll(-1)} aria-label="Previous books">‹</button>
      <div className="book-strip" ref={strip}>
        {books.map((b) => {
          const img = <img src={b.cover} alt={b.title} loading="lazy" />;
          return b.url ? (
            <a key={b.title} href={b.url} className="book" title={b.title}>{img}</a>
          ) : (
            <span key={b.title} className="book" title={b.title}>{img}</span>
          );
        })}
      </div>
      <button className="strip-arrow right" onClick={() => scroll(1)} aria-label="More books">›</button>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section id="about" className="hero section">
        <div className="hero-text">
          <h1 className="hero-heading">{hero.heading}</h1>
          <p>{hero.bio}</p>
          <p className="signature">
            {hero.signature}
            <br />
            <em>{hero.roles}</em>
            <br />
            {hero.published} <span lang="as">{hero.publishedAssamese}</span>
            <br />
            <span className="credentials">{credentials}</span>
          </p>
          <Link to="/#contact" className="btn">Let’s Connect</Link>
        </div>
        <img className="portrait" src={hero.portrait} alt="Portrait of Dr Jayanta Biswa Sarma" />
      </section>

      <section className="glance" aria-label="At a glance">
        {glance.map((g) => (
          <div key={g.figure} className="glance-item">
            <strong>{g.figure}</strong>
            <span>{g.text}</span>
          </div>
        ))}
      </section>

      <section id="research" className="section split">
        <div className="split-left">
          <SectionTitle kicker={research.kicker} title={research.title} />
          {research.intro.map((p) => <p key={p}>{p}</p>)}
          <Link to="/research" className="btn">Explore My Research →</Link>
        </div>
        <div className="split-right accordion">
          {research.areas.map((a, i) => (
            <details key={a.title} open={i === 0} name="research-areas">
              <summary>{a.title}</summary>
              <div className="accordion-body">
                <p>{a.text}</p>
                <p className="themes">{a.themes}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section id="writing" className="section">
        <SectionTitle kicker={writing.kicker} title={writing.title} />
        <p>{writing.intro}</p>
        {writing.channels.map((c) => (
          <div key={c.title} className="channel">
            <h3 className="label">{c.title}</h3>
            <p>{c.text}</p>
            <a href={c.link.url} target="_blank" rel="noopener noreferrer" className="text-link">{c.link.label} →</a>
          </div>
        ))}
        <LatestEssays />
        <Link to="/writing" className="btn">Explore All Writing →</Link>
      </section>
      <BookStrip />
      <div className="new-books">
        <h3 className="label">New &amp; forthcoming books</h3>
        <ul>
          {newBooks.map((b) => (
            <li key={b.title}>
              {b.url ? (
                b.url.startsWith('/') ? <Link to={b.url}><strong>{b.title}</strong></Link> : <a href={b.url} target="_blank" rel="noopener noreferrer"><strong>{b.title}</strong></a>
              ) : <strong>{b.title}</strong>}
              <span>{b.note}</span>
            </li>
          ))}
        </ul>
      </div>
      <hr className="rule" />

      <section id="projects" className="section">
        <SectionTitle kicker={projects.kicker} title={projects.title} />
        <p>{projects.intro}</p>
        <ol className="project-timeline">
          {projects.items.map((p) => (
            <li key={p.title}>
              <h3 className="label">{p.title}</h3>
              <span className="dot" aria-hidden="true" />
              {p.tag && <p className="project-tag">{p.tag}</p>}
              <p>{p.text}</p>
              {p.url && <a className="text-link" href={p.url} target="_blank" rel="noopener noreferrer">Visit →</a>}
            </li>
          ))}
        </ol>
      </section>

      <section id="speaking" className="section">
        <SectionTitle kicker={speakingIntro.kicker} title={speakingIntro.title} />
        <p>{speakingIntro.lead}</p>
        <div className="theme-cards">
          {themes.map((t, i) => (
            <Link key={t.id} to="/speaking" className="theme-card">
              <span className="kicker">Theme {String(i + 1).padStart(2, '0')}</span>
              <h3>{t.label}</h3>
              <p>{t.summary}</p>
              <ul>{t.talks.map((k) => <li key={k.title}>{k.title}</li>)}</ul>
            </Link>
          ))}
        </div>
        <div className="actions">
          <Link to="/speaking" className="btn">Speaking Themes &amp; Talks →</Link>
          <Link to="/speaking#invite" className="btn btn-ghost">Invite Me to Speak</Link>
        </div>
      </section>

      <section id="contact" className="section split">
        <div className="split-left">
          <SectionTitle kicker={contact.kicker} title={contact.title} />
          {contact.text.map((p) => <p key={p}>{p}</p>)}
          <span className="contact-arrow" aria-hidden="true">⟶</span>
        </div>
        <div className="split-right">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
