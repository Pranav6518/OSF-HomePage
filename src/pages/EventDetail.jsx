import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { eventDetails } from '../data/eventDetails';
import PageShell from '../components/PageShell';
import './EventDetail.css';

const statusLabel = { open: 'Registration open', 'opening-soon': 'Opening soon', closed: 'Closed' };
const statusClass = { open: 'badge--open', 'opening-soon': 'badge--soon', closed: 'badge--closed' };

function CalIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1" y="2.5" width="14" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M1 6.5h14M5 1v3M11 1v3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  );
}
function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 1a5 5 0 0 1 5 5c0 4-5 9-5 9S3 9 3 6a5 5 0 0 1 5-5z" stroke="currentColor" strokeWidth="1.3"/>
      <circle cx="8" cy="6" r="1.8" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  );
}
function UsersIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="6" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M1 13c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      <path d="M11 7.5a2.5 2.5 0 1 0 0-5M15 13c0-2.76-1.79-4.5-4-4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  );
}
function ChevronIcon({ open }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"
      style={{ transform: open ? 'rotate(180deg)' : 'none', transition: '200ms' }}>
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function RegistrationForm({ event }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', org: '', role: '', track: '', teamStatus: 'individual', message: '' });

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="reg-success" role="alert">
        <div className="reg-success__icon" aria-hidden="true">✓</div>
        <h3 className="reg-success__heading">You're registered!</h3>
        <p className="reg-success__text">
          A confirmation has been sent to <strong>{form.email}</strong>. We'll be in touch with further details closer to the event.
        </p>
        <Link to="/" className="btn btn-outline" style={{ marginTop: '1.5rem' }}>Back to home</Link>
      </div>
    );
  }

  return (
    <form className="reg-form" onSubmit={handleSubmit} noValidate aria-label="Event registration form">
      <div className="reg-form__row">
        <div className="reg-form__field">
          <label className="reg-form__label" htmlFor="reg-first">First name <span aria-hidden="true">*</span></label>
          <input id="reg-first" name="firstName" type="text" required className="reg-form__input"
            value={form.firstName} onChange={handleChange} placeholder="Ada" autoComplete="given-name" />
        </div>
        <div className="reg-form__field">
          <label className="reg-form__label" htmlFor="reg-last">Last name <span aria-hidden="true">*</span></label>
          <input id="reg-last" name="lastName" type="text" required className="reg-form__input"
            value={form.lastName} onChange={handleChange} placeholder="Lovelace" autoComplete="family-name" />
        </div>
      </div>

      <div className="reg-form__field">
        <label className="reg-form__label" htmlFor="reg-email">Email address <span aria-hidden="true">*</span></label>
        <input id="reg-email" name="email" type="email" required className="reg-form__input"
          value={form.email} onChange={handleChange} placeholder="ada@example.com" autoComplete="email" />
      </div>

      <div className="reg-form__field">
        <label className="reg-form__label" htmlFor="reg-org">Organisation / Institution</label>
        <input id="reg-org" name="org" type="text" className="reg-form__input"
          value={form.org} onChange={handleChange} placeholder="Your company, university or leave blank" />
      </div>

      <div className="reg-form__field">
        <label className="reg-form__label" htmlFor="reg-role">Role / Discipline <span aria-hidden="true">*</span></label>
        <input id="reg-role" name="role" type="text" required className="reg-form__input"
          value={form.role} onChange={handleChange} placeholder="e.g. Software engineer, Designer, Researcher…" />
      </div>

      {event.tracks && event.tracks.length > 0 && (
        <div className="reg-form__field">
          <label className="reg-form__label" htmlFor="reg-track">Preferred challenge track <span aria-hidden="true">*</span></label>
          <select id="reg-track" name="track" required className="reg-form__select"
            value={form.track} onChange={handleChange}>
            <option value="" disabled>Select a track</option>
            {event.tracks.map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </div>
      )}

      <div className="reg-form__field">
        <span className="reg-form__label">Participation</span>
        <div className="reg-form__radio-group" role="radiogroup" aria-label="Individual or team">
          {['individual', 'with-team', 'looking-for-team'].map(opt => (
            <label key={opt} className={`reg-form__radio${form.teamStatus === opt ? ' is-checked' : ''}`}>
              <input type="radio" name="teamStatus" value={opt} checked={form.teamStatus === opt}
                onChange={handleChange} /> {opt === 'individual' ? 'Registering alone' : opt === 'with-team' ? 'Registering with a team' : 'Looking for a team'}
            </label>
          ))}
        </div>
      </div>

      <div className="reg-form__field">
        <label className="reg-form__label" htmlFor="reg-message">Anything you'd like to share? <span className="reg-form__optional">(optional)</span></label>
        <textarea id="reg-message" name="message" className="reg-form__textarea" rows={3}
          value={form.message} onChange={handleChange}
          placeholder="Motivation, questions, accessibility needs…" />
      </div>

      <button type="submit" className="btn btn-primary reg-form__submit">
        {event.registrationStatus === 'opening-soon' ? 'Join the waitlist' : 'Complete registration'}
      </button>
      <p className="reg-form__note">Your information is used only for this event. We do not share it with third parties.</p>
    </form>
  );
}

function FAQ({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="faq" role="list">
      {items.map((item, i) => (
        <div key={i} className={`faq__item${open === i ? ' is-open' : ''}`} role="listitem">
          <button className="faq__question" onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i} aria-controls={`faq-answer-${i}`}>
            {item.q}
            <ChevronIcon open={open === i} />
          </button>
          <div id={`faq-answer-${i}`} className="faq__answer" hidden={open !== i}>
            <p>{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function EventDetail() {
  const { slug } = useParams();
  const event = eventDetails[slug];

  if (!event) {
    return (
      <PageShell>
        <div className="ed-not-found container">
          <h1>Event not found</h1>
          <p>This event does not exist or has been removed.</p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Back to home</Link>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      {/* ── Hero band ──────────────────────────────────── */}
      <div className="ed-hero" style={{ '--event-color': event.color }}>
        <div className="ed-hero__bg" aria-hidden="true" />
        <div className="container">
          <div className="ed-hero__meta">
            <span className={`badge ${statusClass[event.registrationStatus]}`}>
              {statusLabel[event.registrationStatus]}
            </span>
            <span className="ed-meta-pill">{event.category}</span>
            <span className="ed-meta-pill">{event.format}</span>
          </div>
          <h1 className="ed-hero__title">{event.title}</h1>
          <p className="ed-hero__tagline">{event.tagline}</p>

          <div className="ed-hero__details">
            <span className="ed-detail"><CalIcon />{event.date}</span>
            <span className="ed-detail"><PinIcon />{event.location}</span>
            {event.venue && event.venue !== event.location && (
              <span className="ed-detail ed-detail--venue">{event.venue}</span>
            )}
          </div>

          <div className="ed-hero__tags">
            {event.tags.map(t => <span key={t} className="tag">{t}</span>)}
          </div>
        </div>
      </div>

      {/* ── Highlights strip ───────────────────────────── */}
      <div className="ed-highlights">
        <div className="container ed-highlights__inner">
          {event.highlights.map(h => (
            <div key={h.label} className="ed-highlight">
              <span className="ed-highlight__value">{h.value}</span>
              <span className="ed-highlight__label">{h.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Main content + sidebar ─────────────────────── */}
      <div className="container ed-body">
        <div className="ed-content">

          {/* About */}
          <section className="ed-section" aria-labelledby="ed-about">
            <h2 className="ed-section__heading" id="ed-about">About this event</h2>
            <p className="ed-section__text">{event.description}</p>
          </section>

          {/* Challenge tracks */}
          {event.tracks && event.tracks.length > 0 && (
            <section className="ed-section" aria-labelledby="ed-tracks">
              <h2 className="ed-section__heading" id="ed-tracks">Challenge tracks</h2>
              <div className="ed-tracks">
                {event.tracks.map((track, i) => (
                  <div key={track.id} className="ed-track">
                    <div className="ed-track__num" aria-hidden="true">0{i + 1}</div>
                    <div className="ed-track__body">
                      <h3 className="ed-track__name">{track.name}</h3>
                      <p className="ed-track__desc">{track.description}</p>
                      {track.sponsor && (
                        <p className="ed-track__sponsor">Sponsored by {track.sponsor}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Schedule */}
          {event.schedule && event.schedule.length > 0 && (
            <section className="ed-section" aria-labelledby="ed-schedule">
              <h2 className="ed-section__heading" id="ed-schedule">Schedule</h2>
              <div className="ed-schedule">
                {event.schedule.map((day) => (
                  <div key={day.day} className="ed-schedule__day">
                    <h3 className="ed-schedule__day-label">{day.day}</h3>
                    <ul className="ed-schedule__items">
                      {day.items.map((item, i) => (
                        <li key={i} className="ed-schedule__item">
                          <span className="ed-schedule__dot" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Prizes */}
          {event.prizes && event.prizes.length > 0 && (
            <section className="ed-section" aria-labelledby="ed-prizes">
              <h2 className="ed-section__heading" id="ed-prizes">Prizes</h2>
              <div className="ed-prizes">
                {event.prizes.map((p, i) => (
                  <div key={i} className="ed-prize">
                    <div className="ed-prize__left">
                      <span className="ed-prize__place">{p.place}</span>
                      <span className="ed-prize__extras">{p.extras}</span>
                    </div>
                    <span className="ed-prize__value">{p.value}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Eligibility */}
          {event.eligibility && event.eligibility.length > 0 && (
            <section className="ed-section" aria-labelledby="ed-eligibility">
              <h2 className="ed-section__heading" id="ed-eligibility">Eligibility</h2>
              <ul className="ed-eligibility">
                {event.eligibility.map((item, i) => (
                  <li key={i} className="ed-eligibility__item">
                    <span className="ed-eligibility__check" aria-hidden="true">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* FAQ */}
          {event.faqs && event.faqs.length > 0 && (
            <section className="ed-section" aria-labelledby="ed-faqs">
              <h2 className="ed-section__heading" id="ed-faqs">Frequently asked questions</h2>
              <FAQ items={event.faqs} />
            </section>
          )}

        </div>

        {/* ── Sidebar / Registration ──────────────────── */}
        <aside className="ed-sidebar" aria-label="Registration">
          <div className="ed-reg-card">
            <div className="ed-reg-card__header">
              <h2 className="ed-reg-card__title">
                {event.registrationStatus === 'opening-soon' ? 'Join the waitlist' : 'Register for this event'}
              </h2>
              <p className="ed-reg-card__deadline">
                {event.registrationStatus === 'opening-soon'
                  ? 'Registration opens soon. Leave your details to be notified first.'
                  : <>Registration closes <strong>{event.registrationDeadline}</strong></>
                }
              </p>
            </div>
            <RegistrationForm event={event} />
          </div>
        </aside>
      </div>

    </PageShell>
  );
}
