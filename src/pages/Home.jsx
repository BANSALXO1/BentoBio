import { Link } from 'react-router-dom';
import {
  DotGrid,
  InterlockingSquares,
  SectionHeading,
  SocialRail,
} from '../components/Decor/Decor';
import Icon from '../components/Icon/Icon';
import './Home.css';

const showcaseCards = [
  {
    id: 'profile',
    tags: 'Name  Role  Bio  Initials',
    title: 'Profile Identity',
    description: 'Introduce yourself with initials, role, and a focused bio.',
    ctaLabel: 'Edit <~>',
    to: '/builder',
    previewType: 'profile',
  },
  {
    id: 'projects',
    tags: 'Project  About  Social',
    title: 'Modular Bento Cards',
    description: 'Showcase featured work, bio notes, and verified social links.',
    ctaLabel: 'Explore <~>',
    to: '/widgets',
    previewType: 'cards',
  },
  {
    id: 'media',
    tags: 'Music  Image  Live Preview',
    title: 'Personality & Media',
    description: 'Embed now-playing tracks and custom imagery in a dense grid.',
    ctaLabel: 'Build <~>',
    to: '/builder',
    previewType: 'media',
  },
];

const capabilityBoxes = [
  { title: 'Profile', items: 'Name  Role\nBio  Initials' },
  { title: 'Widgets', items: 'About  Social\nProject  Music  Image' },
  { title: 'Grid Sizes', items: 'Small 1x1  Medium 2x1\nWide 2x2  Tall 1x2' },
  { title: 'Persistence', items: 'Async Load\nLocalStorage Save' },
  { title: 'Workspace', items: 'Live Preview  Search\nFilter  Sort  Validation' },
];

function Home() {
  return (
    <div className="home">
      <SocialRail />

      {/* Decorative margin geometry */}
      <div className="home__margin-decor home__margin-decor--top-right" aria-hidden="true" />
      <div className="home__margin-decor home__margin-decor--mid-left" aria-hidden="true">
        <DotGrid rows={5} cols={3} />
      </div>
      <div className="home__margin-decor home__margin-decor--mid-right" aria-hidden="true" />

      <header className="home__nav-wrap">
        <nav className="home__nav" aria-label="Landing page navigation">
          <Link to="/" className="home__logo">
            <span className="home__logo-icon" aria-hidden="true">
              <Icon name="logo" size={16} />
            </span>
            <span className="home__logo-text">BentoBio</span>
          </Link>

          <div className="home__nav-actions">
            <Link to="/dashboard" className="home__nav-link">
              <span className="home__hash" aria-hidden="true">#</span>dashboard
            </Link>
            <Link to="/builder" className="home__nav-link">
              <span className="home__hash" aria-hidden="true">#</span>builder
            </Link>
            <Link to="/widgets" className="home__nav-link">
              <span className="home__hash" aria-hidden="true">#</span>widgets
            </Link>
            <Link to="/templates" className="home__nav-link">
              <span className="home__hash" aria-hidden="true">#</span>templates
            </Link>
            <Link to="/builder" className="home__nav-start">
              Start !!
            </Link>
          </div>
        </nav>
      </header>

      <main className="home__container">
        {/* Hero Section */}
        <section className="home__hero">
          <div className="home__hero-copy">
            <h1 className="home__title">
              BentoBio is a <span className="home__accent">personal space</span> and{' '}
              <span className="home__accent">bento portfolio builder</span>
            </h1>
            <p className="home__description">
              Craft responsive grid-based personal pages where clean structure meets
              live editing.
            </p>
            <div className="home__hero-actions">
              <Link to="/builder" className="home__btn home__btn--primary">
                Start building !!
              </Link>
              <Link to="/dashboard" className="home__btn">
                Dashboard &lt;~&gt;
              </Link>
            </div>
          </div>

          <div className="home__hero-visual">
            <div className="home__visual-stage">
              <InterlockingSquares size={108} className="home__hero-outline" />
              <DotGrid rows={5} cols={5} className="home__hero-dots" />

              <div className="home__showcase" aria-label="Example BentoBio grid">
                <div className="home__showcase-card home__showcase-card--profile">
                  <div className="home__showcase-avatar">PB</div>
                  <p className="home__showcase-name">Pratham Bansal</p>
                  <p className="home__showcase-role">CSE • AIML Developer</p>
                  <p className="home__showcase-bio">Building clean interfaces.</p>
                </div>

                <div className="home__showcase-card home__showcase-card--social">
                  <span className="home__showcase-tag">#connect</span>
                  <div className="home__showcase-links">
                    <span>GitHub ↗</span>
                    <span>LinkedIn ↗</span>
                    <span>Discord ↗</span>
                  </div>
                </div>

                <div className="home__showcase-card home__showcase-card--project">
                  <span className="home__showcase-tag">Featured</span>
                  <p className="home__showcase-title">BentoBio</p>
                  <p className="home__showcase-text">Modular link-in-bio workspace.</p>
                </div>

                <div className="home__showcase-card home__showcase-card--music">
                  <span className="home__showcase-eq" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                  </span>
                  <p className="home__showcase-song">Midnight City</p>
                  <p className="home__showcase-artist">M83</p>
                </div>
              </div>
            </div>

            <div className="home__status-bar">
              <span className="home__status-square" aria-hidden="true" />
              <p>
                Currently building <strong>your BentoBio</strong>
              </p>
            </div>
          </div>
        </section>

        {/* Quote Block */}
        <section className="home__quote-wrap" aria-label="Design philosophy">
          <figure className="home__quote">
            <span className="home__quote-mark home__quote-mark--open" aria-hidden="true">“</span>
            <blockquote className="home__quote-text">
              With great grids comes great digital personality
            </blockquote>
            <span className="home__quote-mark home__quote-mark--close" aria-hidden="true">”</span>
            <figcaption className="home__quote-author">- BentoBio</figcaption>
          </figure>
        </section>

        {/* #widgets / Features */}
        <section className="home__section">
          <SectionHeading
            title="widgets"
            actionTo="/builder"
            actionLabel="Open Builder"
          />

          <div className="home__cards">
            {showcaseCards.map((card) => (
              <article className="home__card" key={card.id}>
                <div className={`home__card-media home__card-media--${card.previewType}`} aria-hidden="true">
                  <div className="home__mini-wireframe">
                    <span className="home__mini-bar" />
                    <span className="home__mini-grid">
                      <span />
                      <span />
                      <span />
                    </span>
                  </div>
                </div>
                <p className="home__card-tags">{card.tags}</p>
                <div className="home__card-body">
                  <h3 className="home__card-title">{card.title}</h3>
                  <p className="home__card-desc">{card.description}</p>
                  <Link to={card.to} className="home__btn home__btn--primary home__btn--sm">
                    {card.ctaLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* #capabilities / Skills-style section */}
        <section className="home__section">
          <SectionHeading title="capabilities" />

          <div className="home__capabilities">
            <div className="home__cap-art" aria-hidden="true">
              <DotGrid rows={5} cols={5} className="home__cap-dots-a" />
              <DotGrid rows={5} cols={5} className="home__cap-dots-b" />
              <div className="home__cap-box-a" />
              <div className="home__cap-box-b" />
              <InterlockingSquares size={96} className="home__cap-outline" />
            </div>

            <div className="home__cap-grid">
              {capabilityBoxes.map((box) => (
                <article className="home__cap-card" key={box.title}>
                  <h3 className="home__cap-title">{box.title}</h3>
                  <p className="home__cap-items">{box.items}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* #how-it-works / About-me style section */}
        <section className="home__section">
          <SectionHeading title="how-it-works" />

          <div className="home__about">
            <div className="home__about-copy">
              <p>Hello, creator!</p>
              <p>
                BentoBio gives you a focused workspace to shape your profile, add modular
                cards, and preview every change live in a responsive CSS Grid.
              </p>
              <p>
                Configure card sizes from compact 1x1 tiles to wide 2x2 showcases, validate
                every link and field, and persist your workspace directly in the browser.
              </p>
              <Link to="/builder" className="home__btn home__btn--primary">
                Launch Builder -&gt;
              </Link>
            </div>

            <div className="home__about-visual" aria-hidden="true">
              <DotGrid rows={5} cols={5} className="home__about-dots-a" />
              <DotGrid rows={4} cols={5} className="home__about-dots-b" />
              <div className="home__about-frame">
                <span className="home__about-step">
                  <strong>01</strong> / Build profile &amp; bio
                </span>
                <span className="home__about-step">
                  <strong>02</strong> / Add &amp; size bento widgets
                </span>
                <span className="home__about-step">
                  <strong>03</strong> / Toggle live preview &amp; save
                </span>
              </div>
              <span className="home__about-underline" />
            </div>
          </div>
        </section>

        {/* #start-here / Contacts style section */}
        <section className="home__section home__section--last">
          <SectionHeading title="start-here" />

          <div className="home__contacts">
            <p className="home__contacts-lead">
              Ready to assemble your personal grid? Jump straight into the Builder or inspect
              your saved cards in the Widgets library.
            </p>

            <div className="home__contact-box">
              <h3 className="home__contact-title">Jump directly</h3>
              <Link to="/builder" className="home__contact-item">
                <Icon name="widgets" size={18} />
                <span>/builder — live editor</span>
              </Link>
              <Link to="/widgets" className="home__contact-item">
                <Icon name="search" size={18} />
                <span>/widgets — card library</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="home__footer">
        <div className="home__footer-inner">
          <div className="home__footer-top">
            <div>
              <div className="home__footer-brand">
                <Icon name="logo" size={16} />
                <span className="home__footer-name">BentoBio</span>
                <span className="home__footer-sub">workspace@bentobio</span>
              </div>
              <p className="home__footer-tagline">
                Personal link-in-bio &amp; bento portfolio builder
              </p>
            </div>

            <div className="home__footer-media">
              <p className="home__footer-media-title">Workspace</p>
              <div className="home__footer-icons">
                <Link to="/dashboard" aria-label="Dashboard">
                  <Icon name="user" size={18} />
                </Link>
                <Link to="/builder" aria-label="Builder">
                  <Icon name="widgets" size={18} />
                </Link>
                <Link to="/settings" aria-label="Settings">
                  <Icon name="settings" size={18} />
                </Link>
              </div>
            </div>
          </div>

          <p className="home__footer-copy">© Copyright 2026. Built with BentoBio</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
