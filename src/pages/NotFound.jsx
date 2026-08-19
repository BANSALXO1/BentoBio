import { Link } from 'react-router-dom';
import './NotFound.css';

// NotFound is shown when the user visits a URL that doesn't exist.
// For example: /hello, /random, /anything-else
// The Link takes them back to the Home page at /.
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
