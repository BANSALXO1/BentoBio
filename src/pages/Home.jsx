import { Link } from 'react-router-dom';
import './Home.css';

// Home is the landing page of BentoBio.
// It no longer receives props from App.
// Instead of using onClick + a prop to navigate,
// it uses <Link to="/builder"> to go to the Builder page.
function Home() {
  return (
    <div className="home">
      {/* ===== Background decorations ===== */}
      <div className="home__bg" aria-hidden="true">
        <div className="home__orb home__orb--purple" />
        <div className="home__orb home__orb--teal" />
      </div>

      {/* ===== Top navigation bar ===== */}
      <nav className="home__nav">
        <div className="home__logo">
          <span className="home__logo-icon">⬡</span>
          <span className="home__logo-text">BentoBio</span>
        </div>
      </nav>

      {/* ===== Hero section ===== */}
      <main className="home__hero">
        <div className="home__badge">
          <span className="home__badge-dot" />
          Your link-in-bio, reimagined
        </div>

        <h1 className="home__title">
          Build your
          <br />
          <span className="home__title-accent">personal space.</span>
        </h1>

        <p className="home__description">
          Create a stunning portfolio and link-in-bio page with customizable
          Bento-style cards. Showcase your work, social links, and personality
          — all in one beautiful, responsive layout.
        </p>

        {/* Link navigates to /builder when clicked.
            It changes the URL, and React Router shows the Builder page. */}
        <Link to="/builder" className="home__cta">
          <span className="home__cta-label">Create My Bento</span>
          <span className="home__cta-arrow">→</span>
        </Link>

        {/* ===== Decorative bento grid preview ===== */}
        <section className="home__preview" aria-label="Bento grid preview">
          <div className="home__bento-grid">
            <div className="home__bento-card home__bento-card--wide" />
            <div className="home__bento-card" />
            <div className="home__bento-card" />
            <div className="home__bento-card" />
            <div className="home__bento-card home__bento-card--wide" />
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
