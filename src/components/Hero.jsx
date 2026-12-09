import { Link } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__accent-bar" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <span className="section-label">OSF Insider Platform</span>

          <h1 className="hero__heading" id="hero-heading">
            Where ideas meet<br />
            <em>collaboration.</em>
          </h1>

          <p className="hero__subtext">
            OSF Insider connects individuals, teams and organizations through{' '}
            <Link to="/explore/hackathons" className="hero__inline-link">hackathons</Link>,{' '}
            <Link to="/explore/workshops" className="hero__inline-link">workshops</Link> and{' '}
            <Link to="/explore/collaborative-events" className="hero__inline-link">collaborative events</Link>.
            Discover your next opportunity — or bring an event to life with us.
          </p>

          <div className="hero__actions">
            <a href="#events" className="btn btn-primary hero__cta-primary">
              Explore Events
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <Link to="/collaborate" className="btn btn-outline hero__btn-outline">
              Partner with OSF
            </Link>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-number">120+</span>
              <span className="hero__stat-label">Events hosted</span>
            </div>
            <div className="hero__stat-sep" aria-hidden="true" />
            <div className="hero__stat">
              <span className="hero__stat-number">8,500+</span>
              <span className="hero__stat-label">Participants</span>
            </div>
            <div className="hero__stat-sep" aria-hidden="true" />
            <div className="hero__stat">
              <span className="hero__stat-number">60+</span>
              <span className="hero__stat-label">Partner organizations</span>
            </div>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__visual-frame">
            <div className="hero__event-card hero__event-card--a">
              <div className="hec__dot hec__dot--hackathon" />
              <div className="hec__meta">
                <span className="hec__cat">Hackathon</span>
                <span className="hec__format">Hybrid</span>
              </div>
              <p className="hec__title">Global Innovation Hackathon 2026</p>
              <p className="hec__date">Dec 12–14, 2026 · Bucharest + Online</p>
              <span className="hec__badge hec__badge--open">Registration open</span>
            </div>

            <div className="hero__event-card hero__event-card--b">
              <div className="hec__dot hec__dot--workshop" />
              <div className="hec__meta">
                <span className="hec__cat">Workshop</span>
                <span className="hec__format">In-Person</span>
              </div>
              <p className="hec__title">Product Design Intensive</p>
              <p className="hec__date">Jan 10–12, 2027 · Cluj-Napoca</p>
              <span className="hec__badge hec__badge--soon">Opening soon</span>
            </div>

            <div className="hero__event-card hero__event-card--c">
              <div className="hec__dot hec__dot--hackathon" />
              <div className="hec__meta">
                <span className="hec__cat">Hackathon</span>
                <span className="hec__format">Online</span>
              </div>
              <p className="hec__title">Open Data Challenge</p>
              <p className="hec__date">Feb 7–9, 2027 · Online</p>
              <span className="hec__badge hec__badge--open">Registration open</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
