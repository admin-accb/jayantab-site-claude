import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle.jsx';
import BookCover from '../components/BookCover.jsx';
import { booksIntro, bookGroups, catalogue, indiaNote } from '../content/books.js';

// A store entry with `until` (YYYY-MM-DD) is hidden from that date.
const today = new Date().toISOString().slice(0, 10);
const current = (s) => !s.until || today < s.until;

const isAssamese = (s) => /[\u0980-\u09FF]/.test(s);

function BookCard({ book }) {
  return (
    <article className="book-card" id={book.id}>
      <BookCover book={book} className="book-card-cover" />
      <div className="book-card-body">
        <h3 lang={isAssamese(book.title) ? 'as' : undefined}>{book.title}</h3>
        {book.subtitle && <p className="book-sub">{book.subtitle}</p>}
        {book.credit && <p className="book-credit">{book.credit}</p>}
        <p className="book-brief">{book.brief}</p>
        <div className="book-stores">
          {book.stores.filter(current).map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="btn btn-small">
              {s.label} →
            </a>
          ))}
          {book.more && (
            book.more.url.startsWith('/')
              ? <Link to={book.more.url} className="text-link">{book.more.label} →</Link>
              : <a href={book.more.url} className="text-link">{book.more.label} →</a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Books() {
  return (
    <section className="section books-page">
      <SectionTitle kicker={booksIntro.kicker} title={booksIntro.title} />
      <p className="books-intro">{booksIntro.text}</p>
      <nav className="books-jump" aria-label="Book sections">
        {bookGroups.map((g) => <a key={g.id} href={`#${g.id}`}>{g.title}</a>)}
      </nav>
      {bookGroups.map((g) => (
        <div key={g.id} id={g.id} className="book-group">
          <h2 className="label">{g.title}</h2>
          {g.id === 'english' && (
            <aside className="india-note" aria-label={indiaNote.title}>
              <strong>{indiaNote.title}</strong>
              {indiaNote.text.map((t) => <p key={t}>{t}</p>)}
            </aside>
          )}
          <div className="book-grid">
            {catalogue.filter((b) => b.group === g.id).map((b) => <BookCard key={b.id} book={b} />)}
          </div>
        </div>
      ))}
      <p className="books-footnote">
        An independent publishing initiative of{' '}
        <a href={booksIntro.publisher.url} target="_blank" rel="noopener noreferrer">{booksIntro.publisher.label}</a>, United Kingdom.
      </p>
    </section>
  );
}
