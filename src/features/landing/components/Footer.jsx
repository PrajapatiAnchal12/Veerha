import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowUpRight, Check } from 'lucide-react';

const FOOTER_COLUMNS = [
  {
    title: 'Platform',
    links: [
      { label: 'Features', href: '#architecture' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'VEERHA Insights', href: '#verticals' },
    ],
  },
  {
    title: 'Industries',
    links: [
      { label: 'VEERHA Hotels', href: '#verticals' },
      { label: 'VEERHA Mobility', href: '#verticals' },
      { label: 'VEERHA Commerce', href: '/commerce' },
      { label: 'VEERHA Realty', href: '#verticals' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Contact & Support', href: '#contact' },
      { label: 'Partner Program', href: '#contact' },
      { label: 'Investor Enquiries', href: '#contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#top' },
      { label: 'Terms of Service', href: '#top' },
      { label: 'Cookie Preferences', href: '#top' },
    ],
  },
];

function SocialLinks() {
  const pillClass =
    'w-8 h-8 rounded-full border border-[#E8B94F]/45 bg-[#171717] text-[#FAF8F2] flex items-center justify-center transition-all duration-200 hover:bg-[#F4A900] hover:text-[#0A0A0A] hover:border-[#F4A900] hover:-translate-y-0.5';

  return (
    <div className="flex items-center gap-2.5 pt-1">
      <a href="#contact" aria-label="VEERHA on LinkedIn" className={pillClass}>
        <span className="font-display text-[11px] font-extrabold leading-none">in</span>
      </a>

      <a href="#contact" aria-label="VEERHA on YouTube" className={pillClass}>
        <svg viewBox="0 0 20 20" className="w-4 h-4" fill="currentColor" aria-hidden="true">
          <path d="M17.4 6.2a2 2 0 0 0-1.4-1.4C14.7 4.4 10 4.4 10 4.4s-4.7 0-6 .4a2 2 0 0 0-1.4 1.4C2.2 7.5 2.2 10 2.2 10s0 2.5.4 3.8a2 2 0 0 0 1.4 1.4c1.3.4 6 .4 6 .4s4.7 0 6-.4a2 2 0 0 0 1.4-1.4c.4-1.3.4-3.8.4-3.8s0-2.5-.4-3.8ZM8.4 12.3V7.7L12.5 10l-4.1 2.3Z" />
        </svg>
      </a>

      <a href="#contact" aria-label="VEERHA on X" className={pillClass}>
        <svg viewBox="0 0 20 20" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
          <path d="M14.9 3.5h2.3l-5 5.7 5.9 7.3h-4.6l-3.6-4.7-4.1 4.7H3.5l5.4-6.1L3.2 3.5h4.7l3.2 4.3 3.8-4.3Zm-.8 11.7h1.3L7.2 4.8H5.8l8.3 10.4Z" />
        </svg>
      </a>

      <a href="#contact" aria-label="VEERHA on Instagram" className={pillClass}>
        <svg viewBox="0 0 20 20" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="3.5" y="3.5" width="13" height="13" rx="3.8" />
          <circle cx="10" cy="10" r="3" />
          <circle cx="13.8" cy="6.2" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      </a>
    </div>
  );
}

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event) {
    event.preventDefault();
    setSubscribed(true);
  }

  return (
    <footer className="relative w-full overflow-hidden bg-[#0A0A0A] text-[#FAF8F2] border-t border-[#2A2A2A]">
      <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-12 pb-6">
        {/* Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-8">
          <div className="lg:col-span-4 flex flex-col gap-3 lg:border-r lg:border-white/15 lg:pr-8">
            <a href="#top" className="inline-block w-fit">
              <span className="font-display text-2xl font-extrabold tracking-tight text-[#FAF8F2]">
                VEERHA
              </span>
              <svg
                viewBox="0 0 120 10"
                className="w-28 h-2 text-[#F4A900] -mt-0.5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 7.5C34 2 84 1.5 118 6.5"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>
            </a>

            <p className="font-body text-xs leading-relaxed text-[#CFCBC2] max-w-xs">
              Your connected AI workforce. Bring customer conversations, lead management and
              marketing workflows together in one intelligent platform.
            </p>

            <SocialLinks />
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col">
                <span className="font-display text-xs sm:text-[13px] font-bold text-[#FAF8F2]">
                  {col.title}
                </span>
                <span className="w-6 h-0.5 rounded-full bg-[#F4A900] mt-1.5 mb-3" aria-hidden="true" />
                <div className="flex flex-col gap-2">
                  {col.links.map((link) =>
                    link.href.startsWith('/') ? (
                      <Link
                        key={link.label}
                        to={link.href}
                        className="font-body text-xs text-[#CFCBC2] hover:text-[#F4A900] hover:translate-x-0.5 transition-all duration-200"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        key={link.label}
                        href={link.href}
                        className="font-body text-xs text-[#CFCBC2] hover:text-[#F4A900] hover:translate-x-0.5 transition-all duration-200"
                      >
                        {link.label}
                      </a>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Middle Newsletter Bar */}
        <div className="rounded-2xl bg-[#151515] border border-[#2B2B2B] px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-xl bg-[#F4A900]/15 border border-[#F4A900]/40 text-[#F4A900] flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </span>
            <span className="hidden sm:block w-px h-9 bg-white/15 shrink-0" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-display text-sm sm:text-[16px] font-bold text-[#FAF8F2]">
                Get practical AI insights
              </span>
              <span className="font-body text-xs text-[#CFCBC2]">
                Product updates, automation ideas and useful guides for growing businesses.
              </span>
            </div>
          </div>

          <form onSubmit={handleSubscribe} className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-initial">
              <Mail
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D99500]"
                aria-hidden="true"
              />
              <input
                type="email"
                required
                placeholder="Your work email"
                className="w-full sm:w-64 pl-10 pr-4 py-2 rounded-full bg-white border border-[#E6E2D8] font-body text-xs text-[#0A0A0A] placeholder:text-[#7A7974] focus:border-[#F4A900] focus:ring-1 focus:ring-[#F4A900] transition-colors"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-6 py-2 rounded-full bg-[#F4A900] text-[#0A0A0A] font-body text-xs font-bold shadow-[0_8px_20px_-6px_rgba(244,169,0,0.45)] hover:bg-[#E8B94F] hover:-translate-y-0.5 transition-all duration-200 shrink-0"
            >
              {subscribed ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Subscribed</span>
                </>
              ) : (
                <span>Subscribe</span>
              )}
            </button>
          </form>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-6 pt-4 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-2 font-body text-[11px] text-[#CFCBC2]">
          <span>© 2025 Catabatic Technology Private Limited. All rights reserved.</span>
          <a
            href="#top"
            className="inline-flex items-center gap-1 font-bold text-[#F4A900] hover:text-[#F2C879] transition-colors"
          >
            <span>VEERHA.COM</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
