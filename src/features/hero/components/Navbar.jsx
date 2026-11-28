import { useState, useRef, useEffect } from 'react';
import './Navbar.css';

const INDUSTRIES = [
  { label: 'Healthcare & Clinics', href: '#healthcare' },
  { label: 'Real Estate', href: '#real-estate' },
  { label: 'Financial Services', href: '#finance' },
  { label: 'E-Commerce & Retail', href: '#retail' },
];

function VeerhaLogo() {
  return (
    <a href="/" className="navbar__brand" aria-label="VEERHA Home">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="navbar__logo-mark"
        aria-hidden="true"
      >
        <circle cx="18" cy="18" r="10.5" stroke="#5B3FD9" strokeWidth="1.25" strokeOpacity="0.45" />
        <path
          d="M12.5 16.5C12.5 13.5 15 11.5 18 11.5C21 11.5 23.5 13.5 23.5 16.5C23.5 18.8 22 20.3 20.5 21.5C19.5 22.3 18.8 23.2 18 24.5C17.2 23.2 16.5 22.3 15.5 21.5C14 20.3 12.5 18.8 12.5 16.5Z"
          fill="#6C4CF5"
          fillOpacity="0.14"
          stroke="#4F32C8"
          strokeWidth="1.2"
        />
        <path
          d="M14.5 16.5H21.5M18 13V21"
          stroke="#4F32C8"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        {/* Satellite nodes */}
        <circle cx="8" cy="10" r="2.6" fill="#FFFFFF" stroke="#5B3FD9" strokeWidth="1.2" />
        <circle cx="28.5" cy="9.5" r="2.6" fill="#FFFFFF" stroke="#5B3FD9" strokeWidth="1.2" />
        <circle cx="27.5" cy="26" r="2.6" fill="#FFFFFF" stroke="#5B3FD9" strokeWidth="1.2" />
      </svg>
      <span className="navbar__brand-text">VEERHA</span>
    </a>
  );
}

function ArrowUpRight() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 14 14"
      fill="none"
      className="btn-arrow"
      aria-hidden="true"
    >
      <path
        d="M4 10L10 4M10 4H5M10 4V9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIndustriesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <VeerhaLogo />

        <nav className="navbar__nav" aria-label="Main navigation">
          <a href="#features" className="navbar__link">
            Features
          </a>

          <div className="navbar__dropdown" ref={dropdownRef}>
            <button
              type="button"
              className="navbar__link navbar__dropdown-trigger"
              aria-expanded={industriesOpen}
              onClick={() => setIndustriesOpen((prev) => !prev)}
            >
              Industries
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                className={`navbar__chevron ${industriesOpen ? 'is-open' : ''}`}
                aria-hidden="true"
              >
                <path
                  d="M3 4.5L6 7.5L9 4.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {industriesOpen && (
              <div className="navbar__menu" role="menu">
                {INDUSTRIES.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="navbar__menu-item"
                    role="menuitem"
                    onClick={() => setIndustriesOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="#pricing" className="navbar__link">
            Pricing
          </a>
        </nav>

        <div className="navbar__actions">
          <a href="#login" className="navbar__btn navbar__btn--ghost">
            Login <ArrowUpRight />
          </a>
          <a href="#book-demo" className="navbar__btn navbar__btn--primary">
            Book a demo <ArrowUpRight />
          </a>
        </div>

        <button
          type="button"
          className="navbar__hamburger"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile">
          <a href="#features" className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>
            Features
          </a>
          <a href="#industries" className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>
            Industries
          </a>
          <a href="#pricing" className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>
            Pricing
          </a>
          <div className="navbar__mobile-actions">
            <a href="#login" className="navbar__btn navbar__btn--ghost">
              Login <ArrowUpRight />
            </a>
            <a href="#book-demo" className="navbar__btn navbar__btn--primary">
              Book a demo <ArrowUpRight />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
