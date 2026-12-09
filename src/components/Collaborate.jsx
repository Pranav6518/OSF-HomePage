import { Link } from 'react-router-dom';
import { partnerTypes } from '../data/events';
import './Collaborate.css';

const steps = [
  { number: '01', title: 'Get in touch', desc: 'Tell us about your organization and what you want to accomplish.' },
  { number: '02', title: 'Design together', desc: 'Work with our team to shape the event format, challenge and goals.' },
  { number: '03', title: 'We handle operations', desc: 'OSF Insider manages registration, platform, communications and logistics.' },
  { number: '04', title: 'You engage participants', desc: 'Focus on your challenge, your community and your outcomes.' },
];

export default function Collaborate() {
  return (
    <section className="collab" id="collaborate" aria-labelledby="collab-heading">

      <div className="collab__upper">
        <div className="container">
          <div className="collab__layout">

            <div className="collab__intro">
              <span className="section-label">For Organizations</span>
              <h2 className="collab__heading" id="collab-heading">
                Host an event<br />with OSF Insider
              </h2>
              <p className="collab__subtext">
                OSF Insider works with companies, agencies, universities and institutions to design and run hackathons, workshops and collaborative programs. We provide the platform, the network and the operational support — you bring the challenge and the ambition.
              </p>
              <Link to="/collaborate" className="btn btn-white collab__cta">
                Start a conversation
              </Link>
            </div>

            <div className="collab__steps">
              {steps.map(step => (
                <div key={step.number} className="collab__step">
                  <span className="collab__step-num">{step.number}</span>
                  <div>
                    <h3 className="collab__step-title">{step.title}</h3>
                    <p className="collab__step-desc">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="collab__lower">
        <div className="container">
          <p className="collab__partner-label">Who we work with</p>
          <div className="collab__partner-grid">
            {partnerTypes.map(pt => (
              <div key={pt.id} className="collab__partner-item">
                <h3 className="collab__partner-title">{pt.title}</h3>
                <p className="collab__partner-desc">{pt.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
