import { useRef } from 'react';
import { Link } from 'react-router-dom';
import ContactForm from '../components/ContactForm.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { hero, research, writing, books, projects, contact } from '../content/site.js';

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
          </p>
          <Link to="/#contact" className="btn">Let’s Connect</Link>
        </div>
        <img className="portrait" src={hero.portrait} alt="Portrait of Dr Jayanta Biswa Sarma" />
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
        <Link to="/writing" className="btn">Explore All Writing →</Link>
      </section>
      <BookStrip />
      <hr className="rule" />

      <section id="projects" className="section">
        <SectionTitle kicker={projects.kicker} title={projects.title} />
        <p>{projects.intro}</p>
        <ol className="project-timeline">
          {projects.items.map((p) => (
            <li key={p.title}>
              <h3 className="label">{p.title}</h3>
              <span className="dot" aria-hidden="true" />
              <p>{p.text}</p>
              {p.url && <a className="text-link" href={p.url} target="_blank" rel="noopener noreferrer">Visit →</a>}
            </li>
          ))}
        </ol>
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
