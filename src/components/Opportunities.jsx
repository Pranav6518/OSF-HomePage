import { Link } from 'react-router-dom';
import { categories } from '../data/events';
import './Opportunities.css';

export default function Opportunities() {
  return (
    <section className="opps" id="opportunities" aria-labelledby="opps-heading">
      <div className="container">

        <div className="opps__header">
          <div className="opps__header-left">
            <h2 className="opps__heading" id="opps-heading">Find your opportunity</h2>
            <p className="opps__subtext">
              Whether you're a developer, designer, researcher or domain expert — there's a format that fits.
            </p>
          </div>
          <span className="opps__header-count">{categories.reduce((n, c) => n + parseInt(c.count), 0)}+ events across all categories</span>
        </div>

        <div className="opps__rule" aria-hidden="true" />

        <div className="opps__list" role="list">
          {categories.map((cat, i) => (
            <Link
              key={cat.id}
              to={`/explore/${cat.slug}`}
              className="opps__item"
              role="listitem"
              aria-label={`Explore ${cat.title} — ${cat.count}`}
            >
              <span className="opps__item-index" aria-hidden="true">0{i + 1}</span>

              <div className="opps__item-body">
                <div className="opps__item-top">
                  <h3 className="opps__item-title">{cat.title}</h3>
                  <span className="opps__item-count">{cat.count}</span>
                </div>
                <p className="opps__item-desc">{cat.description}</p>
              </div>

              <span className="opps__item-arrow" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10h12M12 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </Link>
          ))}
        </div>

        <div className="opps__rule" aria-hidden="true" />

        <div className="opps__footer">
          <p className="opps__footer-text">Not sure where to start?</p>
          <a href="#events" className="opps__footer-link">
            Browse all upcoming events
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
}
