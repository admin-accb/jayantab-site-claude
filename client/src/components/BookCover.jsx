import { useState } from 'react';

// Tries images/books/<id>.jpg, then the book's coverFallback, then draws a text cover.
export default function BookCover({ book, className = '' }) {
  const sources = [`/images/books/${book.id}.jpg`, book.coverFallback].filter(Boolean);
  const [i, setI] = useState(0);
  if (i >= sources.length) {
    return (
      <div className={`text-cover ${className}`} role="img" aria-label={`${book.title} — ${book.subtitle || ''}`}>
        <span className="tc-title" lang={/[\u0980-\u09FF]/.test(book.title) ? 'as' : undefined}>{book.title}</span>
        {book.subtitle && <span className="tc-sub">{book.subtitle}</span>}
        <span className="tc-author">{book.credit || 'Jayanta B. Sarma'}</span>
      </div>
    );
  }
  return (
    <img
      className={className}
      src={sources[i]}
      alt={`Cover of ${book.subtitle && /[\u0980-\u09FF]/.test(book.title) ? book.subtitle : book.title}`}
      loading="lazy"
      onError={() => setI(i + 1)}
    />
  );
}
