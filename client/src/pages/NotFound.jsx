import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page container narrow">
      <h1>Page not found</h1>
      <p>That page doesn’t exist, or it has moved.</p>
      <Link to="/" className="btn">Go to the home page</Link>
    </div>
  );
}
