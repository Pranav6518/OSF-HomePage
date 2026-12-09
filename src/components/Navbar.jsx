import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const navLinks = [
  { label: 'Events', href: '#events' },
  { label: 'Workshops', href: '#opportunities' },
  { label: 'Community', href: '#community' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} role="banner">
      <div className="container navbar__inner">

        {/* Logo */}
        <Link to="/" className="navbar__logo" aria-label="OSF Insider home">
          <span className="navbar__logo-mark">OSF</span>
          <span className="navbar__logo-text">Insider</span>
        </Link>

        {/* Desktop nav */}
        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__links">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="navbar__link">{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop actions */}
        <div className="navbar__actions">
          <Link to="/collaborate" className="btn btn-outline">Partner with us</Link>
          <a href="#events" className="btn btn-primary">Browse Events</a>
        </div>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger${menuOpen ? ' is-open' : ''}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile-menu${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav aria-label="Mobile navigation">
          <ul>
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="navbar__mobile-actions">
          <Link to="/collaborate" className="btn btn-outline" onClick={() => setMenuOpen(false)}>
            Partner with us
          </Link>
          <a href="#events" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
            Browse Events
          </a>
        </div>
      </div>
    </header>
  );
}
