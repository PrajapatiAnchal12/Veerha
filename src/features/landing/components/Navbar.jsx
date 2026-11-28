import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

const INDUSTRIES_MENU = [
  {
    title: 'VEERHA Hotels',
    description: 'Direct bookings and guest chats, answered 24/7.',
    href: '/#verticals',
  },
  {
    title: 'VEERHA Mobility',
    description: 'Cars, bikes and boats matched to buyers.',
    href: '/#verticals',
  },
  {
    title: 'VEERHA Commerce',
    description: 'Recover carts and answer shoppers in chat.',
    href: '/commerce',
    isRoute: true,
  },
  {
    title: 'VEERHA Realty',
    description: 'Every buyer enquiry followed to a site visit.',
    href: '/#verticals',
  },
  {
    title: 'VEERHA Stays',
    description: 'Homestays and villas run from one inbox.',
    href: '/#verticals',
  },
  {
    title: 'Services & Agencies',
    description: 'Leads, follow-ups and client chats in one place.',
    href: '/#verticals',
  },
  {
    title: 'Custom Solutions',
    description: 'AI workflows built around how your team works.',
    href: '/#contact',
  },
];

export default function Navbar() {
  const [industriesOpen, setIndustriesOpen] = useState(false);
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
    <header className="sticky top-0 z-30 bg-paper/95 backdrop-blur-sm border-b border-rule">
      <div className="max-w-7xl mx-auto px-6 md:px-8 h-12 flex items-center justify-between gap-6">
        <Link to="/" className="group flex items-center gap-2">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:scale-105"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" stroke="#0A0A0A" strokeWidth="1.75" />
            <path
              d="M7 8.5L12 16.5L17 8.5"
              stroke="#F4A900"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-lg font-semibold text-ink tracking-tight">VEERHA</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          <a
            href="#routing"
            className="font-body text-label-md text-ink-muted hover:text-ink transition-colors duration-200 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[1.5px] after:bg-copper-accent after:transition-all after:duration-200 hover:after:w-full"
          >
            Routing
          </a>

          <a
            href="#architecture"
            className="font-body text-label-md text-ink-muted hover:text-ink transition-colors duration-200 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[1.5px] after:bg-copper-accent after:transition-all after:duration-200 hover:after:w-full"
          >
            Architecture
          </a>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={industriesOpen}
              onClick={() => setIndustriesOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 font-body text-label-md text-ink-muted hover:text-ink transition-colors duration-200"
            >
              <span>Industries</span>
              <span
                className={`material-symbols-outlined text-body-md transition-transform duration-200 ${
                  industriesOpen ? 'rotate-180 text-ink' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            {industriesOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-3 w-[340px] rounded-lg bg-paper-card border border-rule shadow-xl p-2 flex flex-col gap-0.5 z-50"
              >
                {INDUSTRIES_MENU.map((item) =>
                  item.isRoute ? (
                    <Link
                      key={item.title}
                      to={item.href}
                      role="menuitem"
                      onClick={() => setIndustriesOpen(false)}
                      className="group flex flex-col gap-0.5 px-3.5 py-2.5 rounded transition-colors duration-150 hover:bg-paper"
                    >
                      <span className="font-body text-label-md text-ink group-hover:text-forest-brand transition-colors">
                        {item.title}
                      </span>
                      <span className="font-body text-xs text-ink-muted leading-snug">
                        {item.description}
                      </span>
                    </Link>
                  ) : (
                    <a
                      key={item.title}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setIndustriesOpen(false)}
                      className="group flex flex-col gap-0.5 px-3.5 py-2.5 rounded transition-colors duration-150 hover:bg-paper"
                    >
                      <span className="font-body text-label-md text-ink group-hover:text-forest-brand transition-colors">
                        {item.title}
                      </span>
                      <span className="font-body text-xs text-ink-muted leading-snug">
                        {item.description}
                      </span>
                    </a>
                  )
                )}
              </div>
            )}
          </div>

          <a
            href="#pricing"
            className="font-body text-label-md text-ink-muted hover:text-ink transition-colors duration-200 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[1.5px] after:bg-copper-accent after:transition-all after:duration-200 hover:after:w-full"
          >
            Pricing
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="hover-pill px-3.5 py-1.5 rounded-full border border-rule bg-paper-card text-ink font-body text-xs font-semibold hover:border-ink"
          >
            Login
          </a>
          <a
            href="#contact"
            className="group hover-pill inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#F4A900] text-[#0A0A0A] font-body text-xs font-bold hover:bg-[#E8B94F] shadow-sm"
          >
            <span>Book a demo</span>
            <span
              className="material-symbols-outlined text-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              north_east
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
