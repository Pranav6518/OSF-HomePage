import { pastHighlights } from '../data/events';
import './Community.css';

export default function Community() {
  return (
    <section className="community" id="community" aria-labelledby="community-heading">
      <div className="container">

        <div className="community__header">
          <div className="community__header-left">
            <span className="section-label">Community</span>
            <h2 className="community__heading" id="community-heading">
              Events that made<br />an impact
            </h2>
          </div>
          <p className="community__header-desc">
            OSF Insider has supported a growing community of participants, builders and organizations across Romania and beyond. Here's a selection of past events.
          </p>
        </div>

        <hr className="divider community__divider" />

        {/* Past events — editorial table layout */}
        <div className="community__table">
          <div className="community__table-head">
            <span>Event</span>
            <span>Partner</span>
            <span>Year</span>
            <span>Participants</span>
            <span>Projects</span>
          </div>
          {pastHighlights.map((ev, i) => (
            <div key={ev.id} className="community__table-row">
              <span className="community__event-name">{ev.title}</span>
              <span className="community__partner">{ev.partner}</span>
              <span className="community__year">{ev.year}</span>
              <span className="community__stat">{ev.participants}</span>
              <span className="community__stat">{ev.projects} submissions</span>
            </div>
          ))}
        </div>

        <hr className="divider community__divider" />

        {/* Join community CTA */}
        <div className="community__join">
          <div className="community__join-text">
            <h3 className="community__join-heading">Join the community</h3>
            <p className="community__join-sub">
              Stay informed about upcoming events, early registration and opportunities from our partner organizations.
            </p>
          </div>
          <form className="community__subscribe" onSubmit={e => e.preventDefault()} aria-label="Subscribe to updates">
            <label htmlFor="email-subscribe" className="sr-only">Your email address</label>
            <input
              id="email-subscribe"
              type="email"
              placeholder="Your email address"
              className="community__email-input"
              required
              autoComplete="email"
            />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
          <p className="community__subscribe-note">No spam. Unsubscribe at any time.</p>
        </div>

      </div>
    </section>
  );
}
