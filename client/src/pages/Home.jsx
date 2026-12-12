import { useState } from 'react';
import { Link } from 'react-router-dom';
import ContactForm from '../components/ContactForm.jsx';
import { person, researchSummary, writingChannels, books, projects } from '../content/site.js';

function Portrait() {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="portrait portrait-fallback" aria-hidden="true">JBS</div>;
  return <img className="portrait" src={person.photo} alt={person.name} onError={() => setFailed(true)} />;
}

export default function Home() {
  return (
    <>
      <section id="about" className="hero">
        <div className="container hero-inner">
          <div>
            <p className="kicker">{person.roles}</p>
            <h1>{person.name}</h1>
            <p className="tagline">{person.tagline}</p>
            {person.bio.map((p) => (
              <p key={p} className="lead">{p}</p>
            ))}
            <p className="muted small">{person.alsoAs}</p>
            <div className="actions">
              <Link to="/#contact" className="btn">Let’s connect</Link>
              <Link to="/writing" className="btn btn-ghost">Read my writing</Link>
            </div>
          </div>
          <Portrait />
        </div>
      </section>

      <section id="research" className="section">
        <div className="container">
          <p className="kicker">{researchSummary.kicker}</p>
          <h2>{researchSummary.title}</h2>
          <div className="grid">
            {researchSummary.items.map((i) => (
              <article key={i.title} className="card">
                <h3>{i.title}</h3>
                <p>{i.text}</p>
              </article>
            ))}
          </div>
          <Link to="/research" className="more">Explore my research →</Link>
        </div>
      </section>

      <section id="writing" className="section alt">
        <div className="container">
          <p className="kicker">Writing</p>
          <h2>Writing across languages and ideas</h2>
          <div className="grid grid-2">
            {writingChannels.map((c) => (
              <article key={c.title} className="card">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <a href={c.link.url} target="_blank" rel="noopener noreferrer" className="more">
                  {c.link.label} →
                </a>
              </article>
            ))}
          </div>
          <h3 className="subhead">Books and translations</h3>
          <ul className="book-chips">
            {books.filter((b) => b.type !== 'forthcoming').map((b) => (
              <li key={b.title}>{b.title}</li>
            ))}
          </ul>
          <Link to="/writing" className="more">Explore all writing →</Link>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="container">
          <p className="kicker">{projects.kicker}</p>
          <h2>{projects.title}</h2>
          <div className="grid">
            {projects.items.map((p) => (
              <article key={p.title} className="card">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="more">Visit →</a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section alt">
        <div className="container narrow">
          <p className="kicker">Contact</p>
          <h2>Get in touch</h2>
          <p>For enquiries about writing, research, speaking, civic initiatives or collaboration.</p>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
