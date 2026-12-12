import { site } from '../content/site.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <ul className="footer-links">
        <li><a href={site.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
        <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
      </ul>
      <p>© {new Date().getFullYear()} Jayanta B. Sarma</p>
    </footer>
  );
}
