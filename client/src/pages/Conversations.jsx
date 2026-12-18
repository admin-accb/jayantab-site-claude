import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle.jsx';
import { conversationsIntro, series } from '../content/conversations.js';

function Player({ playlist, video, title }) {
  const src = video
    ? `https://www.youtube-nocookie.com/embed/${video}`
    : `https://www.youtube-nocookie.com/embed/videoseries?list=${playlist}`;
  return (
    <div className="video-frame">
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}

function Episode({ ep, n }) {
  return (
    <article className="episode">
      <div className="episode-head">
        <span className="episode-no">{String(n).padStart(2, '0')}</span>
        <div>
          <p className="episode-date">{ep.date}</p>
          <h3>{ep.title}</h3>
          {ep.titleAs && <p className="episode-as" lang="as">{ep.titleAs}</p>}
        </div>
      </div>
      {ep.video && <Player video={ep.video} title={ep.title} />}
      <p className="episode-context">{ep.context}</p>
      <h4>Summary</h4>
      <ul>{ep.summary.map((s) => <li key={s}>{s}</li>)}</ul>
      <h4>Why it matters</h4>
      <p>{ep.relevance}</p>
    </article>
  );
}

export default function Conversations() {
  return (
    <section className="section conversations-page">
      <SectionTitle kicker={conversationsIntro.kicker} title={conversationsIntro.title} />
      <p className="books-intro">{conversationsIntro.text}</p>
      {series.map((s) => (
        <div key={s.id} id={s.id} className="series">
          <div className="series-head">
            <h2>{s.title}</h2>
            {s.titleAs && <p className="series-as" lang="as">{s.titleAs}</p>}
            <p className="series-meta">{s.meta}</p>
          </div>
          <div className="series-top">
            <div className="series-intro">
              {s.intro.map((p) => <p key={p}>{p}</p>)}
              {s.book && <p><Link to={s.book.to} className="text-link">Read the transcripts in {s.book.label} →</Link></p>}
            </div>
            {s.playlist && (
              <div>
                <Player playlist={s.playlist} title={`${s.title} — playlist`} />
                <p className="video-note">
                  All {s.episodes.length} conversations play in order.{' '}
                  <a href={`https://www.youtube.com/playlist?list=${s.playlist}`} target="_blank" rel="noopener noreferrer">Open on YouTube →</a>
                </p>
              </div>
            )}
          </div>
          <div className="episode-grid">
            {s.episodes.map((ep, i) => <Episode key={ep.title} ep={ep} n={i + 1} />)}
          </div>
        </div>
      ))}
    </section>
  );
}
