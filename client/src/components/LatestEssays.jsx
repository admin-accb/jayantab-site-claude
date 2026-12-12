import { useEffect, useState } from 'react';

// Shows the three latest Substack essays, fetched by the server (/api/essays).
// If the feed can't be reached, the block simply doesn't appear.
export default function LatestEssays() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    let alive = true;
    fetch('/api/essays')
      .then((r) => (r.ok ? r.json() : { items: [] }))
      .then((d) => alive && setItems((d.items || []).slice(0, 3)))
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  if (!items.length) return null;
  return (
    <div className="latest-essays">
      <h3 className="label">Latest essays</h3>
      <div className="essay-grid">
        {items.map((it) => (
          <a key={it.link} className="essay-card" href={it.link} target="_blank" rel="noopener noreferrer">
            <span className="kicker">{it.date}</span>
            <strong>{it.title}</strong>
            {it.summary && <span className="essay-summary">{it.summary}</span>}
            <span className="text-link">Read on Substack →</span>
          </a>
        ))}
      </div>
    </div>
  );
}
