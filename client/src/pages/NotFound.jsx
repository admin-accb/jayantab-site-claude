import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle.jsx';

export default function NotFound() {
  return (
    <section className="section">
      <SectionTitle kicker="Page not found." title="Nothing here" as="h1" />
      <p>That page doesn’t exist, or it has moved.</p>
      <Link to="/" className="btn">Go to the home page</Link>
    </section>
  );
}
