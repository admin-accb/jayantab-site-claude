import { researchPage } from '../content/site.js';

export default function Research() {
  return (
    <div className="page container narrow">
      <p className="kicker">Research</p>
      <h1>Clinical questions, wider systems</h1>
      <p className="lead">{researchPage.intro}</p>

      {researchPage.sections.map((s) => (
        <section key={s.title} className="prose-section">
          <h2>{s.title}</h2>
          <p>{s.text}</p>
          {s.themes.length > 0 && (
            <ul className="tags">
              {s.themes.map((t) => <li key={t}>{t}</li>)}
            </ul>
          )}
        </section>
      ))}

      <section className="prose-section">
        <h2>Publications and research profiles</h2>
        <p>Publications appear under “Jayanta B. Sarma” and “J. B. Sarma”. Full records are on these profiles:</p>
        <ul className="link-list">
          {researchPage.profiles.map((p) => (
            <li key={p.label}>
              <a href={p.url} target="_blank" rel="noopener noreferrer">{p.label} →</a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
