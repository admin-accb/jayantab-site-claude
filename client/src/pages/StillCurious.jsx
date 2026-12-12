import { stillCurious } from '../content/site.js';

export default function StillCurious() {
  return (
    <div className="page container narrow">
      <p className="kicker">An archive</p>
      <h1>{stillCurious.title}</h1>
      <p className="lead">{stillCurious.intro}</p>

      <ol className="timeline">
        {stillCurious.chapters.map((c) => (
          <li key={c.title}>
            <h2>{c.title}</h2>
            <p>{c.text}</p>
          </li>
        ))}
      </ol>

      <blockquote className="lesson">{stillCurious.lesson}</blockquote>

      <section className="prose-section">
        <h2>From the archive</h2>
        <ul className="link-list">
          {stillCurious.archive.map((a) => (
            <li key={a.label}>
              <a href={a.url} target="_blank" rel="noopener noreferrer">{a.label} (PDF) →</a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
