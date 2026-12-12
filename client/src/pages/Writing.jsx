import { writingPage, writingChannels, books } from '../content/site.js';

const groups = [
  { type: 'essays', title: 'Essays in Assamese' },
  { type: 'translation', title: 'Translations into Assamese' },
  { type: 'forthcoming', title: 'Forthcoming in English' },
];

function BookCard({ book }) {
  const inner = (
    <>
      {book.native && <p className="native" lang="as">{book.native}</p>}
      <h3>{book.title}</h3>
      <p>{book.note}</p>
    </>
  );
  return book.url ? (
    <a className="card book" href={book.url} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : (
    <article className="card book">{inner}</article>
  );
}

export default function Writing() {
  return (
    <div className="page container">
      <div className="narrow">
        <p className="kicker">Writing</p>
        <h1>{writingPage.title}</h1>
        {writingPage.intro.map((p) => <p key={p} className="lead">{p}</p>)}
      </div>

      {groups.map((g) => (
        <section key={g.type} className="prose-section">
          <h2>{g.title}</h2>
          <div className="grid">
            {books.filter((b) => b.type === g.type).map((b) => <BookCard key={b.title} book={b} />)}
          </div>
        </section>
      ))}

      <section className="prose-section">
        <h2>The essays continue</h2>
        <div className="grid grid-2">
          {writingChannels.map((c) => (
            <article key={c.title} className="card">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <a href={c.link.url} target="_blank" rel="noopener noreferrer" className="more">{c.link.label} →</a>
            </article>
          ))}
        </div>
      </section>

      <p className="closing narrow">{writingPage.closing}</p>
    </div>
  );
}
