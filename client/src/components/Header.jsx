import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { site, nav } from '../content/site.js';

// Highlights the nav item for the section currently on screen (home page)
// or for the current page (inner pages).
function useActiveSection() {
  const { pathname, hash } = useLocation();
  const [active, setActive] = useState('');
  useEffect(() => {
    if (pathname !== '/') return setActive(pathname);
    setActive(hash ? '/' + hash : '/#about');
    const ids = nav.filter((n) => n.to.startsWith('/#')).map((n) => n.to.slice(2));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive('/#' + visible.target.id);
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0, 0.25, 0.5] }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [pathname, hash]);
  return active;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const isActive = (to) =>
    active === to || (to === '/#research' && active === '/research') || (to === '/#writing' && active === '/writing') || to === active;

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)} aria-label={site.name}>
          <img src={site.logo} alt={site.name} />
        </Link>
        <nav id="site-nav" className={open ? 'nav open' : 'nav'}>
          {nav.map((l) => (
            <Link key={l.to} to={l.to} className={isActive(l.to) ? 'active' : ''} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link to="/speaking#invite" className="btn btn-small header-cta" onClick={() => setOpen(false)}>Invite to speak</Link>
        <a className="icon-btn" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.7c0-1.36-.03-3.1-1.9-3.1-1.9 0-2.2 1.48-2.2 3V21H9z" />
          </svg>
        </a>
        <button className="menu-toggle" aria-expanded={open} aria-controls="site-nav" aria-label="Menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
