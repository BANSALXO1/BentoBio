import { Link } from 'react-router-dom';
import { PageHeading, SectionHeading } from '../components/Decor/Decor';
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
      <PageHeading
        slug="dashboard"
        description={`Welcome back, ${profile.name || 'creator'}. Manage your personal bento space from one focused workspace.`}
      />

      <div className="dashboard__hero">
        <div className="dashboard__hero-head">
          <span className="dashboard__status-square" aria-hidden="true" />
          <span>
            Active profile: <strong>{profile.name || 'Creator'}</strong> ({profile.role || 'Portfolio'})
          </span>
        </div>

        <div className="dashboard__hero-body">
          <h2 className="dashboard__title">
            A clear home for every part of your <span className="dashboard__accent">personal space</span>.
          </h2>
          <p className="dashboard__description">
            You currently have {widgets.length} widgets in your Bento. Start in the builder,
            inspect card structures, and keep your portfolio workflow organized.
          </p>
          <div className="dashboard__actions">
            <Link to="/builder" className="dashboard__primary-action">
              Open Builder &lt;~&gt;
            </Link>
            <Link to="/widgets" className="dashboard__secondary-action">
              Manage Widgets -&gt;
            </Link>
          </div>
        </div>
      </div>

      <div className="dashboard__stats" aria-label="Workspace overview">
        <article className="dashboard__stat-card">
          <span className="dashboard__stat-label">Widgets</span>
          <span className="dashboard__stat-value">{widgets.length}</span>
          <p className="dashboard__stat-hint">cards in your bento page</p>
        </article>
        <article className="dashboard__stat-card">
          <span className="dashboard__stat-label">Social Links</span>
          <span className="dashboard__stat-value">{socialLinkCount}</span>
          <p className="dashboard__stat-hint">connected links added</p>
        </article>
        <article className="dashboard__stat-card">
          <span className="dashboard__stat-label">Product Phase</span>
          <span className="dashboard__stat-value">02</span>
          <p className="dashboard__stat-hint">workspace &amp; persistence active</p>
        </article>
      </div>

      <section className="dashboard__roadmap" aria-labelledby="phase-two-heading">
        <SectionHeading id="phase-two-heading" title="foundation" />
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
