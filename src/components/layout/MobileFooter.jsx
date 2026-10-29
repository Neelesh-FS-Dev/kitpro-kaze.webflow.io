import { Link } from 'react-router-dom';
import { SOCIAL, STUDIO } from '../../data/studio';

const EXPLORE = [
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

const PAGES = [
  { label: 'Style guide', to: '/style-guide' },
  { label: 'Licenses', to: '/licenses' },
  { label: 'Changelog', to: '/changelog' },
  { label: 'Instructions', to: '/instructions' },
];

/**
 * Footer for phones. The desktop footer in SiteFooter is hidden below 768px and this one is shown instead.
 * Rows are plain links, not list items, so the template's list styles cannot add bullets.
 */
export default function MobileFooter() {
  return (
    <footer className="kp-footer-mobile" id="contact">
      <div className="kp-footer-top">
        <p className="kp-footer-brand">Kaarkhanaa</p>
        <p className="kp-footer-tagline">Thoughtfully designed homes &amp; offices</p>
      </div>

      <div className="kp-footer-section">
        <p className="kp-footer-label">Explore</p>
        {EXPLORE.map((item) => (
          <Link key={item.to} to={item.to} className="kp-footer-row">
            <span>{item.label}</span>
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>

      <div className="kp-footer-section">
        <p className="kp-footer-label">Studio</p>
        <p className="kp-footer-address">
          {STUDIO.address.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <a href={STUDIO.phoneHref} className="kp-footer-row">
          <span>{STUDIO.phone}</span>
          <span aria-hidden="true">→</span>
        </a>
        <a href={`mailto:${STUDIO.email}`} className="kp-footer-row">
          <span>{STUDIO.email}</span>
          <span aria-hidden="true">→</span>
        </a>
        <a href={STUDIO.whatsapp} target="_blank" rel="noopener noreferrer" className="kp-footer-row">
          <span>WhatsApp</span>
          <span aria-hidden="true">→</span>
        </a>
        <p className="kp-footer-hours">{STUDIO.hours}</p>
      </div>

      <div className="kp-footer-section">
        <p className="kp-footer-label">Follow</p>
        <div className="kp-footer-social">
          {SOCIAL.map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="kp-footer-pill">
              {item.label}
            </a>
          ))}
        </div>
      </div>

      <div className="kp-footer-section kp-footer-section--last">
        <p className="kp-footer-label">Pages</p>
        <div className="kp-footer-pages">
          {PAGES.map((item) => (
            <Link key={item.to} to={item.to} className="kp-footer-page">
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <p className="kp-footer-credit">
        © 2026 Kaarkhanaa by{' '}
        <a href="https://kaarkhanaa.vercel.app/" target="_blank" rel="noopener noreferrer">
          Aditi Jain
        </a>
      </p>
    </footer>
  );
}
