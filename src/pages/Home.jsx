import { Link } from 'react-router-dom';
import './Home.css';

// Landing page — hero, features, steps, CTA, footer.
function Home() {
  return (
    <div className="home">
      {/* blurred background orbs */}
      <div className="home__bg" aria-hidden="true">
        <div className="home__orb home__orb--purple" />
        <div className="home__orb home__orb--teal" />
      </div>

      <nav className="home__nav" aria-label="Landing page navigation">
        <Link to="/" className="home__logo">
          <span className="home__logo-icon">⬡</span>
          <span className="home__logo-text">BentoBio</span>
        </Link>
        <div className="home__nav-actions">
          <Link to="/dashboard" className="home__nav-link">Dashboard</Link>
          <Link to="/builder" className="home__nav-start">Start building <span aria-hidden="true">→</span></Link>
        </div>
      </nav>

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

        <Link to="/builder" className="home__cta">
          <span className="home__cta-label">Create My Bento</span>
          <span className="home__cta-arrow">→</span>
        </Link>

        {/* static example page, not the real Preview component */}
        <section className="home__preview" aria-label="Example BentoBio page">
          <p className="home__preview-label">A glimpse of your personal space</p>

          <div className="home__showcase">
            <div className="home__showcase-card home__showcase-card--profile">
              <div className="home__showcase-avatar">PB</div>
              <p className="home__showcase-name">Pratham Bansal</p>
              <p className="home__showcase-role">CSE • AIML Student</p>
              <p className="home__showcase-bio">Building things with code.</p>
            </div>

            {/* spans, not real links — this is only a mockup */}
            <div className="home__showcase-card home__showcase-card--social">
              <span className="home__showcase-tag">Connect</span>
              <div className="home__showcase-links">
                <span className="home__showcase-link-item">GitHub ↗</span>
                <span className="home__showcase-link-item">LinkedIn ↗</span>
                <span className="home__showcase-link-item">Instagram ↗</span>
              </div>
            </div>

            <div className="home__showcase-card home__showcase-card--project">
              <span className="home__showcase-tag">Featured Project</span>
              <p className="home__showcase-title">BentoBio</p>
              <p className="home__showcase-text">
                A personal portfolio builder.
              </p>
              <span className="home__showcase-link">View project →</span>
            </div>

            <div className="home__showcase-card home__showcase-card--music">
              {/* decoration only */}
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
