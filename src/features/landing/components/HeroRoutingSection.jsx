import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Play,
  Layers,
  MessageSquare,
  Users,
  CalendarCheck,
  ShoppingBag,
  BarChart3,
} from 'lucide-react';
import heroTeamWoman from '@/assets/hero-team-woman.jpg';

const WORKFLOW_PILLS = [
  { label: 'Product Conversations', Icon: MessageSquare },
  { label: 'Customer Follow-ups', Icon: Users },
  { label: 'Orders & Service Requests', Icon: Layers },
  { label: 'Team Activity & Tasks', Icon: CalendarCheck },
];

const HERO_FEATURES = [
  {
    title: 'Product Engagement',
    description: 'Capture product enquiries and customer interest.',
    Icon: ShoppingBag,
  },
  {
    title: 'Customer Management',
    description: 'Keep customer details, interactions and history in one place.',
    Icon: Users,
  },
  {
    title: 'Follow-ups & Tasks',
    description: 'Create tasks, set reminders and stay on top of every lead.',
    Icon: CalendarCheck,
  },
  {
    title: 'Team Productivity',
    description: 'Track activities, response time and outcomes.',
    Icon: BarChart3,
  },
];

export default function HeroRoutingSection() {
  const [activePill, setActivePill] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActivePill((prev) => (prev + 1) % WORKFLOW_PILLS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="routing"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#FFFDFB] via-[#FFFFFF] to-[#F6F3FF] text-[#211A31] border-b border-[#EEEAFF]"
    >
      {/* Subtle Ambient Lavender & Warm Off-White Top Glow */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#EEEAFF]/45 blur-3xl" />
        <div className="animate-ai-float-slow absolute top-10 right-[12%] w-[460px] h-[460px] rounded-full bg-[#EEEAFF]/85 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-10 pt-8 sm:pt-10 lg:pt-12 pb-8 sm:pb-10 lg:pb-12 flex flex-col gap-6 lg:gap-8">
        {/* Top Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col items-start text-left gap-4 sm:gap-5">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEEAFF] border border-[#DDD6F8] shadow-sm">
              <Layers className="w-3.5 h-3.5 text-[#4B2A92]" />
              <span className="font-body text-[11px] sm:text-xs font-medium text-[#211A31]">
                <strong className="font-bold text-[#32136F]">VEERHA Platform</strong> · Unified Customer Operations
              </span>
            </div>

            {/* Times New Roman Headline matching reference */}
            <h1 className="font-serif text-[34px] sm:text-[44px] lg:text-[50px] leading-[1.09] tracking-[-0.02em] font-bold text-[#211A31]">
              Your team handles the{' '}
              <span className="relative inline-block italic font-bold text-[#211A31]">
                customer
                <svg
                  className="absolute left-0 -bottom-1 w-full h-2.5 text-[#C8B6F6]"
                  viewBox="0 0 180 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8.5C52 3.5 128 3 178 6.5"
                    stroke="currentColor"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              journey.
              <br />
              VEERHA connects it all.
            </h1>

            {/* Body Copy */}
            <p className="font-body text-[13px] sm:text-[15px] leading-[1.65] text-[#746D7E] max-w-[500px]">
              Bring product conversations, customer context, follow-ups and orders together across
              online and offline touchpoints.
            </p>

            {/* Primary + Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#contact"
                className="group hover-pill inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#32136F] hover:bg-[#4B2A92] text-white font-body text-xs sm:text-[13px] font-bold shadow-[0_12px_26px_-6px_rgba(50,19,111,0.45)]"
              >
                <span>See VEERHA in action</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#verticals"
                className="hover-pill inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#F6F3FF] border border-[#32136F]/30 text-[#211A31] font-body text-xs sm:text-[13px] font-semibold shadow-sm"
              >
                <Play className="w-3.5 h-3.5 text-[#4B2A92]" strokeWidth={2.2} />
                <span>Explore verticals</span>
              </a>
            </div>
          </div>

          {/* Right Composite Visual: Lavender Arch + 4 Stacked Pills + Curved Bracket + Woman at Laptop */}
          <div className="lg:col-span-6 relative flex items-end justify-center lg:justify-end min-h-[280px] sm:min-h-[340px] lg:min-h-[365px]">
            {/* Organic Soft Lavender Backdrop Shape */}
            <div
              className="pointer-events-none absolute right-2 sm:right-4 bottom-0 w-[92%] sm:w-[88%] h-[92%] rounded-tl-[220px] rounded-tr-[140px] rounded-bl-[40px] bg-gradient-to-tr from-[#F6F3FF] via-[#EEEAFF] to-[#DDD6F8]/75"
              aria-hidden="true"
            />

            {/* Right Woman at Laptop Photo cleanly blended into background */}
            <div className="relative z-10 w-[84%] sm:w-[74%] lg:w-[76%] ml-auto -mr-2 sm:mr-0 select-none overflow-hidden rounded-tr-3xl">
              <img
                src={heroTeamWoman}
                alt="Team member managing customer operations on VEERHA"
                className="w-full h-auto object-cover object-top mix-blend-multiply"
                style={{
                  maskImage:
                    'linear-gradient(to right, transparent 0%, black 22%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 88%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, black 22%, black 92%, transparent 100%)',
                }}
              />
            </div>

            {/* Left Floating Workflow Pills Stack + Curved Connector */}
            <div className="relative sm:absolute left-0 sm:left-2 lg:-left-2 top-auto sm:top-6 z-20 flex items-center gap-1.5 sm:gap-2 py-2 sm:py-0">
              <div className="flex flex-col gap-2.5 sm:gap-3">
                {WORKFLOW_PILLS.map(({ label, Icon }, idx) => {
                  const isActive = idx === activePill;
                  return (
                    <button
                      key={label}
                      type="button"
                      onMouseEnter={() => setActivePill(idx)}
                      onClick={() => setActivePill(idx)}
                      className={`group flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl border text-left transition-all duration-300 ${
                        isActive
                          ? 'bg-white border-[#4B2A92] shadow-[0_14px_30px_-8px_rgba(50,19,111,0.22)] -translate-y-0.5 scale-[1.02]'
                          : 'bg-white/95 backdrop-blur-sm border-[#EEEAFF] shadow-[0_10px_24px_-8px_rgba(33,26,49,0.1)] hover:border-[#4B2A92]/60'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                          isActive
                            ? 'bg-[#32136F] text-white'
                            : 'bg-[#EEEAFF] text-[#4B2A92] group-hover:bg-[#32136F] group-hover:text-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" strokeWidth={2.1} />
                      </span>
                      <span className="font-body text-[11.5px] sm:text-xs font-bold text-[#211A31] whitespace-nowrap pr-1">
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Curved Purple Connector Bracket with Dots spanning Pill 1 -> Pill 4 */}
              <svg
                className="hidden sm:block w-11 h-[196px] -ml-1 shrink-0 text-[#4B2A92]"
                viewBox="0 0 44 196"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 24 H18 C32 24, 34 36, 34 52 V144 C34 160, 32 172, 18 172 H4"
                  stroke="currentColor"
                  strokeOpacity="0.65"
                  strokeWidth="1.25"
                />
                <circle cx="14" cy="24" r="2.6" fill="#32136F" />
                <circle cx="34" cy="74" r="2" fill="#4B2A92" fillOpacity="0.7" />
                <circle cx="34" cy="122" r="2.5" fill="#32136F" />
                <circle cx="12" cy="172" r="2.6" fill="#32136F" />
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Feature Strip Card */}
        <div className="rounded-2xl bg-white border border-[#EEEAFF] shadow-[0_18px_46px_-14px_rgba(33,26,49,0.09)] px-4 sm:px-6 py-4 sm:py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#EEEAFF] gap-4 lg:gap-0">
            {HERO_FEATURES.map(({ title, description, Icon }, idx) => (
              <div
                key={title}
                className={`flex items-start gap-3.5 ${
                  idx === 0 ? 'lg:pr-5' : idx === 3 ? 'lg:pl-6' : 'lg:px-5'
                } ${idx > 0 ? 'pt-3 sm:pt-0' : ''}`}
              >
                <span className="w-10 h-10 rounded-full bg-[#EEEAFF] border border-[#DDD6F8]/70 text-[#4B2A92] flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" strokeWidth={2.1} />
                </span>
                <div className="min-w-0">
                  <h2 className="font-body text-[13px] sm:text-[13.5px] font-bold text-[#211A31] leading-snug">
                    {title}
                  </h2>
                  <p className="mt-0.5 font-body text-[11px] sm:text-[11.5px] leading-[1.45] text-[#746D7E]">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
