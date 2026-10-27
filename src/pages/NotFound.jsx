
import { Link } from 'react-router-dom';
import './NotFound.css';

// Shown for any URL that doesn't match a route
function NotFound() {
  return (
    <div className="not-found">
      <div className="not-found__content">
        <h1 className="not-found__code">404</h1>
        <p className="not-found__message">Page Not Found</p>
        <p className="not-found__hint">
          The page you are looking for does not exist.
        </p>
        <Link to="/" className="not-found__link">
          Go Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
