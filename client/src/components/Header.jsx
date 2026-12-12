import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/#about', label: 'About' },
  { to: '/research', label: 'Research' },
  { to: '/writing', label: 'Writing' },
  { to: '/#projects', label: 'Projects' },
  { to: '/still-curious', label: 'Still Curious' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          Jayanta B. Sarma
        </Link>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
        <nav id="site-nav" className={open ? 'nav open' : 'nav'}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/#contact" className="btn btn-small" onClick={() => setOpen(false)}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
