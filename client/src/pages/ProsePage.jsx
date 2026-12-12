import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { marked } from 'marked';
import SectionTitle from '../components/SectionTitle.jsx';
import { research } from '../content/site.js';

// A long-form page: kicker + big title, then the Markdown file rendered as HTML.
// The Markdown files are written by the site owner, so rendering their HTML is safe.
export default function ProsePage({ kicker, title, subtitle, markdown, showProfiles = false }) {
  const html = useMemo(() => {
    const out = marked.parse(markdown);
    // Open external links in a new tab.
    return out.replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');
  }, [markdown]);

  return (
    <article className="section prose-page">
      <SectionTitle kicker={kicker} title={title} as="h1" />
      {subtitle && <p className="subtitle">{subtitle}</p>}
      {showProfiles && (
        <div className="profile-buttons">
          {research.profiles.map((p) => (
            <a key={p.label} className="btn" href={p.url} target="_blank" rel="noopener noreferrer">
              {p.label} ↗
            </a>
          ))}
        </div>
      )}
      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
      {!showProfiles && <Link to="/writing" className="btn">Explore All Writing →</Link>}
    </article>
  );
}
