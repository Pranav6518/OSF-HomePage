import { useState } from 'react';
import { Link } from 'react-router-dom';
import { partnerTypes } from '../data/events';
import PageShell from '../components/PageShell';
import './CollaboratePage.css';

const eventTypes = [
  { id: 'hackathon', label: 'Hackathon' },
  { id: 'workshop', label: 'Workshop' },
  { id: 'collaborative', label: 'Collaborative programme' },
  { id: 'other', label: 'Other / Not sure yet' },
];

const orgTypes = [
  { id: 'company', label: 'Company / Startup' },
  { id: 'university', label: 'University / Research institution' },
  { id: 'agency', label: 'Agency or consultancy' },
  { id: 'ngo', label: 'NGO / Non-profit' },
  { id: 'government', label: 'Government / Public institution' },
  { id: 'other', label: 'Other' },
];

const reasons = [
  { icon: '⚡', title: 'Talent and innovation pipeline', desc: 'Engage with a highly motivated community of builders, designers and researchers solving real challenges.' },
  { icon: '◈', title: 'Validated ideas and prototypes', desc: 'Surface novel solutions to problems you define, with teams working under real constraints for 24–72 hours.' },
  { icon: '⬡', title: 'Visible impact and community good will', desc: "Demonstrate your organization's commitment to open innovation and civic contribution." },
  { icon: '◻', title: 'Full operational support', desc: 'OSF handles all platform, registration, communication and logistics so you focus entirely on your challenge.' },
];

const steps = [
  { num: '01', title: 'Get in touch', desc: 'Tell us about your organization, your objectives and the type of event you have in mind.' },
  { num: '02', title: 'Discovery call', desc: 'A 30-minute call with our partnerships team to understand your challenge in depth and explore format options.' },
  { num: '03', title: 'Event design', desc: 'We draft a brief, challenge structure and event plan. You review and refine until it matches your goals.' },
  { num: '04', title: 'Build and promote', desc: 'OSF publishes the event, opens registration, communicates to our network and sets up the platform.' },
  { num: '05', title: 'Run the event', desc: 'You focus on participants and your challenge. We handle everything else — logistics, mentors, judging process, awards.' },
];

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', org: '', orgType: '',
    eventType: '', participantEstimate: '', timeline: '', message: '',
  });

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="collab-success" role="alert">
        <div className="collab-success__icon" aria-hidden="true">✓</div>
        <h3 className="collab-success__heading">Message received</h3>
        <p className="collab-success__text">
          Thank you for reaching out. A member of our partnerships team will be in touch at <strong>{form.email}</strong> within two business days.
        </p>
        <Link to="/" className="btn btn-outline" style={{ marginTop: '1.5rem' }}>Back to home</Link>
      </div>
    );
  }

  return (
    <form className="collab-form" onSubmit={handleSubmit} noValidate aria-label="Partnership inquiry form">
      <div className="collab-form__row">
        <div className="collab-form__field">
          <label className="collab-form__label" htmlFor="cf-first">First name <span aria-hidden="true">*</span></label>
          <input id="cf-first" name="firstName" type="text" required className="collab-form__input"
            value={form.firstName} onChange={handleChange} placeholder="Ada" autoComplete="given-name" />
        </div>
        <div className="collab-form__field">
          <label className="collab-form__label" htmlFor="cf-last">Last name <span aria-hidden="true">*</span></label>
          <input id="cf-last" name="lastName" type="text" required className="collab-form__input"
            value={form.lastName} onChange={handleChange} placeholder="Lovelace" autoComplete="family-name" />
        </div>
      </div>

      <div className="collab-form__field">
        <label className="collab-form__label" htmlFor="cf-email">Work email <span aria-hidden="true">*</span></label>
        <input id="cf-email" name="email" type="email" required className="collab-form__input"
          value={form.email} onChange={handleChange} placeholder="ada@yourorg.com" autoComplete="email" />
      </div>

      <div className="collab-form__field">
        <label className="collab-form__label" htmlFor="cf-org">Organisation name <span aria-hidden="true">*</span></label>
        <input id="cf-org" name="org" type="text" required className="collab-form__input"
          value={form.org} onChange={handleChange} placeholder="Your company or institution" />
      </div>

      <div className="collab-form__field">
        <label className="collab-form__label" htmlFor="cf-orgtype">Organisation type <span aria-hidden="true">*</span></label>
        <select id="cf-orgtype" name="orgType" required className="collab-form__select"
          value={form.orgType} onChange={handleChange}>
          <option value="" disabled>Select one</option>
          {orgTypes.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
        </select>
      </div>

      <div className="collab-form__field">
        <label className="collab-form__label" htmlFor="cf-eventtype">Type of event you're interested in</label>
        <select id="cf-eventtype" name="eventType" className="collab-form__select"
          value={form.eventType} onChange={handleChange}>
          <option value="" disabled>Select one</option>
          {eventTypes.map(e => <option key={e.id} value={e.id}>{e.label}</option>)}
        </select>
      </div>

      <div className="collab-form__row">
        <div className="collab-form__field">
          <label className="collab-form__label" htmlFor="cf-participants">Expected participants</label>
          <input id="cf-participants" name="participantEstimate" type="text" className="collab-form__input"
            value={form.participantEstimate} onChange={handleChange} placeholder="e.g. 50–100, 200+" />
        </div>
        <div className="collab-form__field">
          <label className="collab-form__label" htmlFor="cf-timeline">Preferred timeline</label>
          <input id="cf-timeline" name="timeline" type="text" className="collab-form__input"
            value={form.timeline} onChange={handleChange} placeholder="e.g. Q2 2027, flexible" />
        </div>
      </div>

      <div className="collab-form__field">
        <label className="collab-form__label" htmlFor="cf-message">
          Tell us about your challenge or objectives <span aria-hidden="true">*</span>
        </label>
        <textarea id="cf-message" name="message" required className="collab-form__textarea" rows={5}
          value={form.message} onChange={handleChange}
          placeholder="Describe what you want to achieve. What problem are you bringing to participants? What outcome matters most?" />
      </div>

      <button type="submit" className="btn btn-primary collab-form__submit">
        Send inquiry
      </button>
      <p className="collab-form__note">We respond to all partnership inquiries within two business days.</p>
    </form>
  );
}

export default function CollaboratePage() {
  return (
    <PageShell>

      {/* ── Hero ──────────────────────────────────────── */}
      <div className="cp-hero">
        <div className="cp-hero__bg" aria-hidden="true" />
        <div className="container">
          <span className="section-label cp-hero__label">For Organizations</span>
          <h1 className="cp-hero__title">Host an event<br />with OSF Insider</h1>
          <p className="cp-hero__sub">
            OSF Insider partners with companies, agencies, universities and institutions to design, run and scale hackathons, workshops and collaborative programmes. We bring the platform, the network and the operational expertise.
          </p>
        </div>
      </div>

      {/* ── Why partner ───────────────────────────────── */}
      <section className="cp-why" aria-labelledby="cp-why-heading">
        <div className="container">
          <span className="section-label">Why partner with OSF</span>
          <h2 className="cp-section-heading" id="cp-why-heading">
            What you get from the collaboration
          </h2>
          <div className="cp-why__grid">
            {reasons.map(r => (
              <div key={r.title} className="cp-reason">
                <span className="cp-reason__icon" aria-hidden="true">{r.icon}</span>
                <div>
                  <h3 className="cp-reason__title">{r.title}</h3>
                  <p className="cp-reason__desc">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who we work with ──────────────────────────── */}
      <section className="cp-who" aria-labelledby="cp-who-heading">
        <div className="container">
          <span className="section-label">Who we work with</span>
          <h2 className="cp-section-heading" id="cp-who-heading">
            Organizations of all kinds
          </h2>
          <div className="cp-who__grid">
            {partnerTypes.map(pt => (
              <div key={pt.id} className="cp-who__item">
                <h3 className="cp-who__title">{pt.title}</h3>
                <p className="cp-who__desc">{pt.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process steps ─────────────────────────────── */}
      <section className="cp-process" aria-labelledby="cp-process-heading">
        <div className="container">
          <span className="section-label">How it works</span>
          <h2 className="cp-section-heading" id="cp-process-heading">
            From first conversation to live event
          </h2>
          <div className="cp-steps">
            {steps.map((step, i) => (
              <div key={step.num} className="cp-step">
                <div className="cp-step__num">{step.num}</div>
                <div className="cp-step__body">
                  <h3 className="cp-step__title">{step.title}</h3>
                  <p className="cp-step__desc">{step.desc}</p>
                </div>
                {i < steps.length - 1 && <div className="cp-step__connector" aria-hidden="true" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact form ──────────────────────────────── */}
      <section className="cp-contact" id="contact" aria-labelledby="cp-contact-heading">
        <div className="container">
          <div className="cp-contact__layout">
            <div className="cp-contact__intro">
              <span className="section-label">Get in touch</span>
              <h2 className="cp-section-heading" id="cp-contact-heading">
                Start a conversation
              </h2>
              <p className="cp-contact__sub">
                Fill in the form and a member of our partnerships team will respond within two business days. There's no commitment at this stage — just a conversation.
              </p>
              <div className="cp-contact__detail">
                <span className="cp-contact__detail-label">Email</span>
                <a href="mailto:events@osf.ro" className="cp-contact__detail-value">events@osf.ro</a>
              </div>
              <div className="cp-contact__detail">
                <span className="cp-contact__detail-label">Response time</span>
                <span className="cp-contact__detail-value">Within 2 business days</span>
              </div>
              <div className="cp-contact__detail">
                <span className="cp-contact__detail-label">Languages</span>
                <span className="cp-contact__detail-value">English, Romanian</span>
              </div>
            </div>

            <div className="cp-contact__form-wrap">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

    </PageShell>
  );
}
