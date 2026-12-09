import './Footer.css';

const footerNav = [
  {
    heading: 'Platform',
    links: [
      { label: 'Browse Events', href: '#events' },
      { label: 'Workshops', href: '#opportunities' },
      { label: 'Hackathons', href: '#opportunities' },
      { label: 'Collaborative Events', href: '#opportunities' },
    ],
  },
  {
    heading: 'Organizations',
    links: [
      { label: 'Host an event', href: '#collaborate' },
      { label: 'Partner with us', href: '#collaborate' },
      { label: 'Case studies', href: '#community' },
    ],
  },
  {
    heading: 'OSF',
    links: [
      { label: 'About OSF', href: '#about' },
      { label: 'Contact', href: 'mailto:events@osf.ro' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Use', href: '#' },
    ],
  },
];

const socialLinks = [
  { label: 'LinkedIn', href: '#', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>
    </svg>
  )},
  { label: 'Twitter / X', href: '#', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )},
  { label: 'Facebook', href: '#', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )},
];

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo" id="about">
      <div className="container">

        <div className="footer__upper">
          {/* Brand */}
          <div className="footer__brand">
            <a href="#" className="footer__logo" aria-label="OSF Insider home">
              <span className="footer__logo-mark">OSF</span>
              <span className="footer__logo-text">Insider</span>
            </a>
            <p className="footer__tagline">
              Connecting people and organizations through hackathons, workshops and collaborative events.
            </p>
            <div className="footer__social">
              {socialLinks.map(s => (
                <a key={s.label} href={s.href} aria-label={s.label} className="footer__social-link">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {footerNav.map(col => (
            <nav key={col.heading} aria-label={`${col.heading} links`}>
              <p className="footer__col-heading">{col.heading}</p>
              <ul className="footer__col-links">
                {col.links.map(l => (
                  <li key={l.label}>
                    <a href={l.href} className="footer__link">{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <hr className="divider footer__divider" />

        <div className="footer__lower">
          <p className="footer__copy">
            © {new Date().getFullYear()} OSF Digital Transformation. All rights reserved.
          </p>
          <p className="footer__contact">
            <a href="mailto:events@osf.ro" className="footer__link">events@osf.ro</a>
          </p>
        </div>

      </div>
    </footer>
  );
}
