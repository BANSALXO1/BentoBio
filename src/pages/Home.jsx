import { Link } from 'react-router-dom';
import './Home.css';

// Home is the landing page of BentoBio.
// It no longer receives props from App.
// Instead of using onClick + a prop to navigate,
// it uses <Link to="/builder"> to go to the Builder page.
//
// The page is built from five parts, top to bottom:
//   1. Hero            — headline, description, the first CTA and a
//                        static Bento showcase (example page)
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

        {/* ===== Bento showcase =====
            A small STATIC example of a finished BentoBio page.
            It is only marketing content: plain JSX + CSS, no state,
            and it does NOT use the real Preview or Widget components. */}
        <section className="home__preview" aria-label="Example BentoBio page">
          <p className="home__preview-label">A glimpse of your personal space</p>

          <div className="home__showcase">
            {/* ----- Profile (biggest card: 2 columns x 2 rows) ----- */}
            <div className="home__showcase-card home__showcase-card--profile">
              <div className="home__showcase-avatar">PB</div>
              <p className="home__showcase-name">Pratham Bansal</p>
              <p className="home__showcase-role">CSE • AIML Student</p>
              <p className="home__showcase-bio">Building things with code.</p>
            </div>

            {/* ----- Social (tall card: 1 column x 2 rows) -----
                These are plain spans, not real links, because the
                showcase is only a picture of what a page looks like. */}
            <div className="home__showcase-card home__showcase-card--social">
              <span className="home__showcase-tag">Connect</span>
              <div className="home__showcase-links">
                <span className="home__showcase-link-item">GitHub ↗</span>
                <span className="home__showcase-link-item">LinkedIn ↗</span>
                <span className="home__showcase-link-item">Instagram ↗</span>
              </div>
            </div>

            {/* ----- Project (wide card: 2 columns x 1 row) ----- */}
            <div className="home__showcase-card home__showcase-card--project">
              <span className="home__showcase-tag">Featured Project</span>
              <p className="home__showcase-title">BentoBio</p>
              <p className="home__showcase-text">
                A personal portfolio builder.
              </p>
              <span className="home__showcase-link">View project →</span>
            </div>

            {/* ----- Now Playing (small card: 1 column x 1 row) ----- */}
            <div className="home__showcase-card home__showcase-card--music">
              {/* Static equalizer bars — decoration only, no animation */}
              <span className="home__showcase-eq" aria-hidden="true">
                <span className="home__showcase-eq-bar" />
                <span className="home__showcase-eq-bar" />
                <span className="home__showcase-eq-bar" />
                <span className="home__showcase-eq-bar" />
              </span>
              <span className="home__showcase-tag">Now Playing</span>
              <p className="home__showcase-song">Midnight City</p>
              <p className="home__showcase-artist">M83</p>
            </div>

            {/* ----- About (full width: 3 columns x 1 row) ----- */}
            <div className="home__showcase-card home__showcase-card--about">
              <span className="home__showcase-tag">About</span>
              <div className="home__showcase-about-lines">
                <span>Build your profile.</span>
                <span>Show your work.</span>
                <span>Share your links.</span>
              </div>
            </div>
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