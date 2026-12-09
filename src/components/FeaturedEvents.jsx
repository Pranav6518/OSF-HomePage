import { Link } from 'react-router-dom';
import { featuredEvents } from '../data/events';
import './FeaturedEvents.css';

const statusLabel = { open: 'Registration open', 'opening-soon': 'Opening soon', closed: 'Registration closed' };
const statusClass = { open: 'badge--open', 'opening-soon': 'badge--soon', closed: 'badge--closed' };

export default function FeaturedEvents() {
  const [primary, ...rest] = featuredEvents;

  return (
    <section className="events" id="events" aria-labelledby="events-heading">
      <div className="container">

        <div className="events__header">
          <div>
            <span className="section-label">Upcoming Events</span>
            <h2 className="events__heading" id="events-heading">
              Featured events
            </h2>
          </div>
          <a href="#" className="btn btn-ghost events__see-all">
            View all events
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        <div className="events__grid">

          {/* Primary feature — editorial layout */}
          <article className="event-primary" aria-label={primary.title}>
            <div className="event-primary__image" aria-hidden="true">
              <div className="event-primary__image-placeholder">
                <span>⚡</span>
              </div>
            </div>
            <div className="event-primary__body">
              <div className="event-primary__meta">
                <span className={`badge ${statusClass[primary.registrationStatus]}`}>
                  {statusLabel[primary.registrationStatus]}
                </span>
                <span className="event-meta-tag">{primary.category}</span>
                <span className="event-meta-sep" aria-hidden="true" />
                <span className="event-meta-tag">{primary.format}</span>
              </div>

              <h3 className="event-primary__title">{primary.title}</h3>
              <p className="event-primary__tagline">{primary.tagline}</p>

              <div className="event-primary__details">
                <span className="event-detail">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <rect x="1" y="2" width="12" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M1 5.5h12M4.5 1v2M9.5 1v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                  {primary.date}
                </span>
                <span className="event-detail">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M7 1a4 4 0 0 1 4 4c0 3-4 8-4 8S3 8 3 5a4 4 0 0 1 4-4z" stroke="currentColor" strokeWidth="1.2"/>
                    <circle cx="7" cy="5" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
                  </svg>
                  {primary.location}
                </span>
              </div>

              <div className="event-primary__tags">
                {primary.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>

              <div className="event-primary__actions">
                <Link to={`/events/${primary.slug}`} className="btn btn-primary">
                  Register now
                </Link>
                <span className="event-deadline">
                  Deadline: {primary.registrationDeadline}
                </span>
              </div>
            </div>
          </article>

          {/* Secondary events — compact list */}
          <div className="events__secondary">
            <p className="events__secondary-label">More upcoming</p>
            {rest.map(ev => (
              <article key={ev.id} className="event-row" aria-label={ev.title}>
                <div className={`event-row__indicator event-row__indicator--${ev.category.toLowerCase()}`} aria-hidden="true" />
                <div className="event-row__body">
                  <div className="event-row__meta">
                    <span className={`badge badge--sm ${statusClass[ev.registrationStatus]}`}>
                      {statusLabel[ev.registrationStatus]}
                    </span>
                    <span className="event-meta-tag">{ev.format}</span>
                  </div>
                  <h3 className="event-row__title">{ev.title}</h3>
                  <p className="event-row__tagline">{ev.tagline}</p>
                  <div className="event-row__details">
                    <span className="event-detail">{ev.date}</span>
                    <span className="event-detail event-detail--sep">{ev.location}</span>
                  </div>
                </div>
                <Link
                  to={`/events/${ev.slug}`}
                  className="event-row__link btn btn-ghost"
                  aria-label={`View ${ev.title}`}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
