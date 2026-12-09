import { Link } from 'react-router-dom';
import './PageShell.css';

export default function PageShell({ children }) {
  return (
    <div className="page-shell">
      <header className="page-shell__nav">
        <div className="container page-shell__nav-inner">
          <Link to="/" className="page-shell__logo" aria-label="OSF Insider home">
            <span className="page-shell__logo-mark">OSF</span>
            <span className="page-shell__logo-text">Insider</span>
          </Link>
          <Link to="/" className="page-shell__back">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to home
          </Link>
        </div>
      </header>
      <main className="page-shell__main">
        {children}
      </main>
      <footer className="page-shell__footer">
        <div className="container page-shell__footer-inner">
          <span>© {new Date().getFullYear()} OSF Digital Transformation</span>
          <Link to="/" className="page-shell__footer-link">OSF Insider</Link>
        </div>
      </footer>
    </div>
  );
}
