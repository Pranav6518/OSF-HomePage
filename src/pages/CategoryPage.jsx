import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { categoryDetails } from '../data/categoryDetails';
import PageShell from '../components/PageShell';
import './CategoryPage.css';

const statusMeta = {
  open:           { label: 'Registration open',  cls: 'st--open' },
  'opening-soon': { label: 'Opening soon',        cls: 'st--soon' },
  announced:      { label: 'Coming soon',         cls: 'st--soon' },
  tbc:            { label: 'Date TBC',            cls: 'st--tbc'  },
  closed:         { label: 'Closed',              cls: 'st--tbc'  },
};

function FAQItem({ item, i, open, onToggle }) {
  return (
    <div className={`faq-row${open ? ' faq-row--open' : ''}`}>
      <button
        className="faq-row__q"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`faq-a-${i}`}
      >
        <span className="faq-row__num">0{i + 1}</span>
        <span className="faq-row__text">{item.q}</span>
        <span className="faq-row__toggle" aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      <div id={`faq-a-${i}`} className="faq-row__a" hidden={!open}>
        {item.a}
      </div>
    </div>
  );
}

export default function CategoryPage() {
  const { slug } = useParams();
  const cat = categoryDetails[slug];
  const [openFaq, setOpenFaq] = useState(null);

  if (!cat) {
    return (
      <PageShell>
        <div style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>
            Category not found
          </h1>
          <Link to="/" className="btn btn-primary">Back to home</Link>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>

      {/* ━━━━ MASTHEAD ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="cp2-masthead">
        <div className="container cp2-masthead__inner">

          <div className="cp2-masthead__left">
            <p className="cp2-eyebrow">
              <Link to="/" className="cp2-eyebrow__home">Home</Link>
              <span aria-hidden="true"> / </span>
              Explore
              <span aria-hidden="true"> / </span>
              <span>{cat.title}</span>
            </p>

            <h1 className="cp2-masthead__title">{cat.title}</h1>
            <p className="cp2-masthead__deck">{cat.tagline}</p>

            <div className="cp2-masthead__meta">
              <span className="cp2-count">{cat.upcomingCount}</span>
              {cat.stats.slice(0, 2).map(s => (
                <span key={s.label} className="cp2-metaitem">
                  <strong>{s.value}</strong> {s.label}
                </span>
              ))}
            </div>
          </div>

          <div className="cp2-masthead__right">
            <p className="cp2-masthead__about">{cat.description}</p>
            <div className="cp2-masthead__extra-stats">
              {cat.stats.slice(2).map(s => (
                <div key={s.label} className="cp2-xstat">
                  <span className="cp2-xstat__val">{s.value}</span>
                  <span className="cp2-xstat__lbl">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        <div className="cp2-masthead__rule" aria-hidden="true">
          <div className="container">
            <div className="cp2-rule-line" />
          </div>
        </div>
      </div>

      {/* ━━━━ EVENTS TABLE ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="cp2-events" id="events">
        <div className="container">

          <div className="cp2-events__header">
            <h2 className="cp2-events__heading">Upcoming {cat.title.toLowerCase()}</h2>
            <span className="cp2-events__count">{cat.upcomingCount}</span>
          </div>

          <div className="cp2-event-table" role="list">
            {cat.upcomingEvents.map((ev, i) => {
              const status = statusMeta[ev.status] ?? statusMeta.announced;
              return (
                <div key={i} className="cp2-event-row" role="listitem">

                  {/* Index */}
                  <span className="cp2-event-row__idx" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Core info */}
                  <div className="cp2-event-row__core">
                    <h3 className="cp2-event-row__name">{ev.title}</h3>
                    <div className="cp2-event-row__sub">
                      <span>{ev.date}</span>
                      <span className="cp2-dot" aria-hidden="true" />
                      <span>{ev.location}</span>
                      <span className="cp2-dot" aria-hidden="true" />
                      <span>{ev.format}</span>
                    </div>
                    {ev.tracks?.length > 0 && (
                      <div className="cp2-event-row__tracks">
                        {ev.tracks.map(t => (
                          <span key={t} className="cp2-track">{t}</span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Status + action */}
                  <div className="cp2-event-row__right">
                    <span className={`cp2-status ${status.cls}`}>{status.label}</span>
                    {ev.slug
                      ? <Link to={`/events/${ev.slug}`} className="cp2-event-row__link">
                          {ev.status === 'opening-soon' ? 'Join waitlist' : 'View & register'}
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </Link>
                      : <button className="cp2-event-row__link cp2-notify">
                          Notify me
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>
                    }
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* ━━━━ WHO + HOW — editorial two-col ━━━━━━━━━━━━━━━━━ */}
      <div className="cp2-middle">
        <div className="container cp2-middle__inner">

          {/* Left — Who it's for */}
          <div className="cp2-middle__col">
            <h2 className="cp2-col-heading">Who this is for</h2>
            <div className="cp2-roles">
              {cat.whoIsItFor.map((w, i) => (
                <div key={w.role} className="cp2-role">
                  <div className="cp2-role__header">
                    <span className="cp2-role__n">{String(i + 1).padStart(2,'0')}</span>
                    <h3 className="cp2-role__title">{w.role}</h3>
                  </div>
                  <p className="cp2-role__desc">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="cp2-middle__divider" aria-hidden="true" />

          {/* Right — How it works */}
          <div className="cp2-middle__col">
            <h2 className="cp2-col-heading">How it works</h2>
            <div className="cp2-process">
              {cat.howItWorks.map((s, i) => (
                <div key={s.step} className="cp2-process__step">
                  <div className="cp2-process__track" aria-hidden="true">
                    <span className="cp2-process__dot" />
                    {i < cat.howItWorks.length - 1 && <span className="cp2-process__line" />}
                  </div>
                  <div className="cp2-process__body">
                    <h3 className="cp2-process__title">{s.title}</h3>
                    <p className="cp2-process__desc">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ━━━━ FORMATS — full-bleed horizontal band ━━━━━━━━━━━ */}
      <div className="cp2-formats">
        <div className="container cp2-formats__inner">
          <div className="cp2-formats__label">
            <p className="cp2-formats__kicker">Formats</p>
            <h2 className="cp2-formats__heading">Participate how it works for you</h2>
          </div>
          <div className="cp2-formats__list">
            {cat.formats.map((f, i) => (
              <div key={f.name} className="cp2-format-item">
                <span className="cp2-format-item__n" aria-hidden="true">{String(i + 1).padStart(2,'0')}</span>
                <h3 className="cp2-format-item__name">{f.name}</h3>
                <p className="cp2-format-item__desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ━━━━ FAQ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="cp2-faq">
        <div className="container cp2-faq__inner">

          <div className="cp2-faq__side">
            <h2 className="cp2-faq__heading">Questions</h2>
            <p className="cp2-faq__contact">
              Anything else?<br />
              <a href="mailto:events@osf.ro">events@osf.ro</a>
            </p>
          </div>

          <div className="cp2-faq__list">
            {cat.faq.map((item, i) => (
              <FAQItem
                key={i}
                item={item}
                i={i}
                open={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </div>

        </div>
      </div>

      {/* ━━━━ FOOTER BAND ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="cp2-foot">
        <div className="container cp2-foot__inner">
          <div className="cp2-foot__left">
            <p className="cp2-foot__heading">
              Want to host a {cat.title.slice(0,-1).toLowerCase()}?
            </p>
            <p className="cp2-foot__sub">
              OSF Insider partners with organisations to design and run events. We handle everything operational.
            </p>
          </div>
          <Link to="/collaborate" className="btn btn-white cp2-foot__btn">
            Talk to us about hosting
          </Link>
        </div>
      </div>

    </PageShell>
  );
}
