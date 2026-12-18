import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon';
import './Decor.css';

export function DotGrid({ rows = 5, cols = 5, className = '' }) {
  const dots = Array.from({ length: rows * cols }, (_, index) => index);

  return (
    <div
      className={['dot-grid', className].filter(Boolean).join(' ')}
      style={{ gridTemplateColumns: `repeat(${cols}, 4px)` }}
      aria-hidden="true"
    >
      {dots.map((dot) => (
        <span className="dot-grid__dot" key={dot} />
      ))}
    </div>
  );
}

export function InterlockingSquares({ size = 84, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 53 53"
      fill="none"
      aria-hidden="true"
      className={['interlocking-squares', className].filter(Boolean).join(' ')}
    >
      <mask id="bentobio-outline-a" fill="white">
        <path
          d="M0 14H13H26V27H13V40H26V53H13H0V40V27V14Z"
          fillRule="evenodd"
          clipRule="evenodd"
        />
      </mask>
      <path
        d="M13 14H0V27V40V53H13H26V40H13V27H26V14H13Z"
        strokeWidth="2"
        stroke="#C778DD"
        mask="url(#bentobio-outline-a)"
      />
      <mask
        id="bentobio-outline-b"
        maskUnits="userSpaceOnUse"
        x="25"
        y="0"
        width="28"
        height="41"
        fill="black"
      >
        <rect fill="white" x="25" width="28" height="41" />
        <path
          d="M26 1H39H52V14V27V40H39H26V27H39V14H26V1Z"
          fillRule="evenodd"
          clipRule="evenodd"
        />
      </mask>
      <path
        d="M39 1H26V14H39V27H26V40H39H52V27V14V1H39Z"
        strokeWidth="2"
        stroke="#C778DD"
        mask="url(#bentobio-outline-b)"
      />
    </svg>
  );
}

export function SectionHeading({ id, title, actionTo, actionLabel }) {
  return (
    <div className="section-heading">
      <h2 className="section-heading__title" id={id}>
        <span className="section-heading__hash" aria-hidden="true">#</span>
        {title}
      </h2>
      <span className="section-heading__line" aria-hidden="true" />
      {actionTo && actionLabel && (
        <Link to={actionTo} className="section-heading__action">
          {actionLabel} <span aria-hidden="true">~~&gt;</span>
        </Link>
      )}
    </div>
  );
}

export function PageHeading({ slug, description }) {
  return (
    <header className="page-heading">
      <h1 className="page-heading__title">
        <span className="page-heading__slash" aria-hidden="true">/</span>
        {slug}
      </h1>
      {description && <p className="page-heading__description">{description}</p>}
    </header>
  );
}

export function SocialRail() {
  return (
    <aside className="social-rail" aria-label="Workspace quick links">
      <span className="social-rail__line" aria-hidden="true" />
      <div className="social-rail__links">
        <Link to="/builder" className="social-rail__link" title="Builder" aria-label="Open Builder">
          <Icon name="widgets" size={20} />
        </Link>
        <Link to="/widgets" className="social-rail__link" title="Widgets" aria-label="Manage Widgets">
          <Icon name="project" size={20} />
        </Link>
        <Link to="/settings" className="social-rail__link" title="Settings" aria-label="Workspace Settings">
          <Icon name="settings" size={20} />
        </Link>
      </div>
    </aside>
  );
}
