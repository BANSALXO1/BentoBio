import { Link } from 'react-router-dom';
import './Home.css';

// Home is the landing page of BentoBio.
// It no longer receives props from App.
// Instead of using onClick + a prop to navigate,
// it uses <Link to="/builder"> to go to the Builder page.
//
// The page is built from five parts, top to bottom:
//   1. Hero            — headline, description and the first CTA
//   2. Why BentoBio?   — four feature cards
//   3. How It Works    — three simple steps
//   4. Final CTA       — a second "Create My Bento" button
//   5. Footer          — branding and a short tagline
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

      {/* ===== Section A: Why BentoBio? ===== */}
      <section className="home__section">
        <h2 className="home__section-title">Why BentoBio?</h2>
        <p className="home__section-subtitle">
          Everything you need to put yourself online, in one simple builder.
        </p>

        <div className="home__features">
          <div className="home__feature-card">
            <span className="home__feature-icon">👤</span>
            <h3 className="home__feature-title">Build your profile</h3>
            <p className="home__feature-text">
              Add your name, your role, and a short bio that introduces you.
            </p>
          </div>

          <div className="home__feature-card">
            <span className="home__feature-icon">🔗</span>
            <h3 className="home__feature-title">Add projects and links</h3>
            <p className="home__feature-text">
              Show your work and connect every social profile in one place.
            </p>
          </div>

          <div className="home__feature-card">
            <span className="home__feature-icon">🧩</span>
            <h3 className="home__feature-title">Customize your layout</h3>
            <p className="home__feature-text">
              Pick a size for every card and shape your own Bento grid.
            </p>
          </div>

          <div className="home__feature-card">
            <span className="home__feature-icon">⚡</span>
            <h3 className="home__feature-title">See changes live</h3>
            <p className="home__feature-text">
              Every edit appears instantly in the preview beside the editor.
            </p>
          </div>
        </div>
      </section>

      {/* ===== Section B: How It Works ===== */}
      <section className="home__section">
        <h2 className="home__section-title">How It Works</h2>
        <p className="home__section-subtitle">
          Three steps from empty page to personal space.
        </p>

        <div className="home__steps">
          <div className="home__step">
            <span className="home__step-number">1</span>
            <h3 className="home__step-title">Build</h3>
            <p className="home__step-text">
              Customize your profile and widgets.
            </p>
          </div>

          <div className="home__step">
            <span className="home__step-number">2</span>
            <h3 className="home__step-title">Design</h3>
            <p className="home__step-text">
              Arrange your content in a Bento-style layout.
            </p>
          </div>

          <div className="home__step">
            <span className="home__step-number">3</span>
            <h3 className="home__step-title">Preview</h3>
            <p className="home__step-text">
              See your personal page before sharing it.
            </p>
          </div>
        </div>
      </section>

      {/* ===== Section C: Final CTA =====
          Same <Link to="/builder"> approach as the hero button. */}
      <section className="home__final-cta">
        <h2 className="home__final-cta-title">Ready to build your Bento?</h2>
        <p className="home__final-cta-text">
          Start with a blank grid and make it yours.
        </p>

        <Link to="/builder" className="home__cta">
          <span className="home__cta-label">Create My Bento</span>
          <span className="home__cta-arrow">→</span>
        </Link>
      </section>

      {/* ===== Section D: Footer ===== */}
      <footer className="home__footer">
        <div className="home__footer-brand">
          <span className="home__logo-icon">⬡</span>
          <span className="home__footer-name">BentoBio</span>
        </div>
        <p className="home__footer-tagline">Build your personal space.</p>
        <p className="home__footer-note">
          A React + Vite project · © 2026 BentoBio
        </p>
      </footer>
    </div>
  );
}

export default Home;