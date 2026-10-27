import { Link } from 'react-router-dom';
import useBento from '../hooks/useBento';
import './Dashboard.css';

const progressItems = [
  'Shape your profile and bento grid in the live Builder.',
  'Manage cards through the shared Widgets view without changing their layout.',
  'Save locally with validation, status feedback, and reusable UI patterns.',
];

function Dashboard() {
  const { profile, widgets } = useBento();
  const socialLinkCount = widgets.reduce(
    (total, widget) => total + (widget.type === 'social' ? widget.links.length : 0),
    0
  );

  return (
    <section className="dashboard">
      <div className="dashboard__hero">
        <p className="dashboard__eyebrow">Welcome back, {profile.name || 'creator'}</p>
        <h1 className="dashboard__title">A clear home for every part of your personal space.</h1>
        <p className="dashboard__description">
          You currently have {widgets.length} widgets in your Bento. Start in
          the builder, explore page structures, and keep your portfolio workflow
          in one focused place.
        </p>
        <div className="dashboard__actions">
          <Link to="/builder" className="dashboard__primary-action">
            Open Builder <span aria-hidden="true">→</span>
          </Link>
          <Link to="/widgets" className="dashboard__secondary-action">
            Manage Widgets
          </Link>
        </div>
      </div>

      <div className="dashboard__stats" aria-label="Workspace overview">
        <article className="dashboard__stat-card">
          <span className="dashboard__stat-value">{widgets.length}</span>
          <span className="dashboard__stat-label">widgets in your page</span>
        </article>
        <article className="dashboard__stat-card">
          <span className="dashboard__stat-value">{socialLinkCount}</span>
          <span className="dashboard__stat-label">social links added</span>
        </article>
        <article className="dashboard__stat-card">
          <span className="dashboard__stat-value">02</span>
          <span className="dashboard__stat-label">current product phase</span>
        </article>
      </div>

      <section className="dashboard__roadmap" aria-labelledby="phase-two-heading">
        <div className="dashboard__roadmap-heading">
          <p className="dashboard__eyebrow">Phase 2</p>
          <h2 id="phase-two-heading">What this foundation unlocks</h2>
        </div>
        <ol className="dashboard__progress-list">
          {progressItems.map((item, index) => (
            <li className="dashboard__progress-item" key={item}>
              <span className="dashboard__progress-number">0{index + 1}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
      </section>
    </section>
  );
}

export default Dashboard;
