import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Layers,
  Zap,
  ShieldCheck,
  Headset,
  BedDouble,
  Home,
  ShoppingCart,
  Car,
  CalendarDays,
  Check,
  Crown,
  TrendingUp,
  Settings,
  MessageSquare,
} from 'lucide-react';
import pricingAiChip from '@/assets/pricing-ai-chip.jpg';
import { PRICING_DATA_BY_INDUSTRY } from '@/features/landing/data/pricingPlansData';

const INDUSTRY_TABS = [
  { id: 'core', label: 'VEERHA Core', Icon: null },
  { id: 'hotels', label: 'Hotels', Icon: BedDouble },
  { id: 'realty', label: 'Real Estate', Icon: Home },
  { id: 'commerce', label: 'E-commerce', Icon: ShoppingCart },
  { id: 'mobility', label: 'Mobility', Icon: Car },
  { id: 'stays', label: 'Stays', Icon: CalendarDays },
  { id: 'services', label: 'Services', Icon: Layers },
];

const HERO_ORBIT_ICONS = [
  {
    title: 'Growth Analytics',
    Icon: TrendingUp,
    posClass: 'top-[14.6%] left-[14.6%] -translate-x-1/2 -translate-y-1/2',
  },
  {
    title: 'AI Conversations',
    Icon: MessageSquare,
    posClass: 'top-[14.6%] left-[85.4%] -translate-x-1/2 -translate-y-1/2',
  },
  {
    title: 'Multi-Channel Stack',
    Icon: Layers,
    posClass: 'top-[85.4%] left-[85.4%] -translate-x-1/2 -translate-y-1/2',
  },
  {
    title: 'Automation Rules',
    Icon: Settings,
    posClass: 'top-[85.4%] left-[14.6%] -translate-x-1/2 -translate-y-1/2',
  },
];

function formatINR(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/** VEERHA 3D Core Chip & Pedestal with 4 continuously orbiting Deep Purple capability tiles */
function HeroVeerhaCoreVisual() {
  return (
    <div className="relative w-full max-w-[440px] h-[250px] sm:h-[290px] lg:h-[310px] mx-auto lg:ml-auto lg:mr-0 flex items-center justify-center select-none">
      {/* Subtle lavender radial glow behind the pedestal */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(75,42,146,0.22)_0%,rgba(238,234,255,0.22)_55%,transparent_75%)] blur-2xl"
        aria-hidden="true"
      />
      <img
        src={pricingAiChip}
        alt="VEERHA 3D Core Chip"
        className="relative z-10 w-full h-full object-contain mix-blend-multiply"
        style={{
          maskImage: 'radial-gradient(ellipse 50% 48% at 50% 50%, black 76%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 50% 48% at 50% 50%, black 76%, transparent 100%)',
        }}
      />

      {/* 4 Glossy 3D Deep Purple Floating Capability Icons continuously orbiting */}
      <div className="group/orbit pointer-events-none absolute w-[205px] h-[205px] sm:w-[234px] sm:h-[234px] lg:w-[248px] lg:h-[248px] rounded-full animate-orbit-cw hover:[animation-play-state:paused] z-20">
        {HERO_ORBIT_ICONS.map(({ title, Icon, posClass }) => (
          <div key={title} className={`pointer-events-auto group/tile absolute ${posClass}`}>
            <div className="relative animate-orbit-ccw group-hover/orbit:[animation-play-state:paused] w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#6D47C7] via-[#4B2A92] to-[#32136F] text-white border border-[#EEEAFF]/80 shadow-[0_14px_26px_-6px_rgba(50,19,111,0.52),inset_0_2px_3px_rgba(255,255,255,0.45)] flex items-center justify-center cursor-pointer transition-transform duration-200 group-hover/tile:scale-110">
              <Icon className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-sm" strokeWidth={2.2} />
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-[#211A31] text-[#EEEAFF] font-body text-[10.5px] font-semibold whitespace-nowrap shadow-md opacity-0 translate-y-1 transition-all duration-200 group-hover/tile:opacity-100 group-hover/tile:translate-y-0">
                {title}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PricingSection() {
  const [selectedIndustry, setSelectedIndustry] = useState('core');
  const [billing, setBilling] = useState('monthly');
  const [cardsVisible, setCardsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCardsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const industryConfig =
    PRICING_DATA_BY_INDUSTRY[selectedIndustry] || PRICING_DATA_BY_INDUSTRY.core;
  const activePlans = industryConfig.plans;
  const isYearly = billing === 'yearly';

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#FFFDFB] via-[#FFFFFF] to-[#F6F3FF] border-b border-[#EEEAFF] py-8 sm:py-10 lg:py-12"
    >
      {/* Flowing Soft Lavender & Deep Purple Ribbon Waves */}
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="purpleWaveTopRight" x1="60%" y1="0%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#EEEAFF" stopOpacity="0" />
            <stop offset="55%" stopColor="#D7CDF8" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#4B2A92" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="purpleWaveBottom" x1="0%" y1="40%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EEEAFF" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#F6F3FF" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#4B2A92" stopOpacity="0.14" />
          </linearGradient>
        </defs>
        <path
          d="M680 -20 C 900 40, 1080 180, 1460 110 L 1460 -20 Z"
          fill="url(#purpleWaveTopRight)"
        />
        <path
          d="M840 -10 C 1020 90, 1180 260, 1460 220 L 1460 -10 Z"
          fill="#EEEAFF"
          fillOpacity="0.55"
        />
        <path
          d="M-40 315 C 240 235, 520 360, 860 285 C 1140 225, 1300 310, 1480 215 L 1480 520 L -40 520 Z"
          fill="url(#purpleWaveBottom)"
        />
        <path
          d="M-40 465 C 260 405, 620 500, 980 445 C 1220 408, 1360 465, 1480 420"
          stroke="#4B2A92"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />
      </svg>

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Hero Split — aligned identically to the Industry Filter Bar width */}
        <div className="max-w-[1040px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEEAFF] border border-[#DDD6F8] shadow-sm font-body text-[10.5px] sm:text-[11px] font-bold tracking-[0.12em] uppercase text-[#211A31]">
              <Layers className="w-3.5 h-3.5 text-[#4B2A92]" />
              Pricing Plans
            </span>

            <h2 className="mt-3.5 font-serif text-3xl sm:text-[42px] lg:text-[46px] font-bold tracking-tight leading-[1.12] text-[#211A31]">
              Start lean.{' '}
              <span className="italic font-bold text-[#32136F]">Grow</span>
              <br />
              when you&apos;re{' '}
              <span className="relative inline-block">
                ready.
                <svg
                  viewBox="0 0 150 12"
                  className="absolute left-0 -bottom-1 w-full h-2.5 text-[#4B2A92]"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8.5C40 3 108 2 148 6.5"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-3 font-body text-xs sm:text-[14px] leading-relaxed text-[#746D7E] max-w-md">
              Flexible plans designed for teams of every size.
              <br />
              Pick what fits today, scale anytime.
            </p>

            {/* 3 Trust Features */}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px] font-semibold text-[#211A31]">
              <span className="inline-flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#4B2A92]" />
                Quick Setup
              </span>
              <span className="hidden sm:inline-block w-px h-3.5 bg-[#DDD6F8]" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#4B2A92]" />
                Secure &amp; Reliable
              </span>
              <span className="hidden sm:inline-block w-px h-3.5 bg-[#DDD6F8]" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <Headset className="w-3.5 h-3.5 text-[#4B2A92]" />
                Dedicated Support
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroVeerhaCoreVisual />
          </div>
        </div>

        {/* Interactive Industry Filter Bar */}
        <div className="mt-3 sm:mt-4 max-w-[1040px] mx-auto rounded-2xl lg:rounded-full bg-white border border-[#EEEAFF] shadow-[0_14px_34px_-12px_rgba(33,26,49,0.08)] p-1.5 flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-1">
          {INDUSTRY_TABS.map(({ id, label, Icon }, idx) => {
            const isActive = selectedIndustry === id;
            return (
              <div key={id} className="flex items-center flex-1 min-w-[110px] lg:min-w-0">
                <button
                  type="button"
                  onClick={() => setSelectedIndustry(id)}
                  className={`w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full font-body text-xs font-bold transition-all duration-200 whitespace-nowrap ${isActive
                    ? 'bg-gradient-to-r from-[#32136F] to-[#4B2A92] text-white shadow-[0_6px_16px_-4px_rgba(50,19,111,0.45)]'
                    : 'text-[#746D7E] hover:bg-[#F6F3FF] hover:text-[#211A31]'
                    }`}
                >
                  {Icon && (
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#EEEAFF]' : 'text-[#4B2A92]'
                        }`}
                    />
                  )}
                  <span>{label}</span>
                </button>
                {idx < INDUSTRY_TABS.length - 1 && !isActive && (
                  <span
                    className="hidden lg:block w-px h-4 bg-[#EEEAFF] shrink-0 ml-1"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Monthly / Yearly Toggle */}
        <div className="mt-3 flex justify-center">
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-[#EEEAFF] shadow-sm">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`px-5 py-1.5 rounded-full font-body text-xs font-bold transition-all duration-200 ${!isYearly
                ? 'bg-[#32136F] text-white shadow-sm'
                : 'text-[#746D7E] hover:text-[#211A31]'
                }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling('yearly')}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-body text-xs font-bold transition-all duration-200 ${isYearly
                ? 'bg-[#32136F] text-white shadow-sm'
                : 'text-[#746D7E] hover:text-[#211A31]'
                }`}
            >
              <span>Yearly</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-colors ${isYearly
                  ? 'bg-[#4B2A92] text-white'
                  : 'bg-[#EEEAFF] text-[#32136F]'
                  }`}
              >
                save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Row */}
        <div className="mt-5 flex flex-wrap justify-center items-stretch gap-4 pt-2">
          {activePlans.map((plan, index) => {
            const {
              id,
              eyebrow,
              name,
              desc,
              monthly,
              yearly,
              meta,
              yearlyNote,
              subMeta,
              cta,
              badge,
              popular,
              features,
            } = plan;

            const activeAmount = isYearly ? yearly : monthly;
            const computedPrice =
              activeAmount == null ? 'Custom' : formatINR(activeAmount);
            const hasYearlyDiscount =
              isYearly && yearly != null && yearly !== monthly;
            const periodLabel = hasYearlyDiscount
              ? '/ month, billed yearly'
              : '/ month';

            return (
              <div
                key={`${selectedIndustry}-${id}`}
                style={{ transitionDelay: `${index * 140}ms` }}
                className={`w-full sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)] transition-all duration-700 ease-out ${cardsVisible
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-6 scale-[0.97]'
                  }`}
              >
                <article
                  className={`group relative h-full rounded-[22px] p-5 flex flex-col transition-all duration-200 hover:-translate-y-1.5 bg-white text-[#211A31] ${popular
                    ? 'border-2 border-[#32136F] ring-2 ring-[#4B2A92]/30 shadow-[0_24px_48px_-12px_rgba(50,19,111,0.18)]'
                    : 'border border-[#EEEAFF] shadow-[0_14px_34px_-12px_rgba(33,26,49,0.08)] hover:border-[#4B2A92] hover:shadow-[0_22px_44px_-12px_rgba(50,19,111,0.16)]'
                    }`}
                >
                  {/* Floating Popular Crown Badge */}
                  {badge && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#32136F] border border-[#4B2A92]/40 text-white font-body text-[9.5px] font-bold tracking-[0.08em] uppercase shadow-md whitespace-nowrap">
                        <Crown className="w-3 h-3 text-[#EEEAFF] fill-[#EEEAFF]" />
                        {badge}
                      </span>
                    </div>
                  )}

                  <div className="relative z-10 flex flex-col flex-1">
                    <span className="font-body text-[10px] font-bold tracking-[0.09em] uppercase text-[#4B2A92]">
                      {eyebrow}
                    </span>
                    <h3 className="mt-1 font-display text-[19px] font-bold tracking-tight leading-snug text-[#211A31]">
                      {name}
                    </h3>
                    <p className="mt-1.5 font-body text-[11.5px] leading-relaxed min-h-[34px] text-[#746D7E]">
                      {desc}
                    </p>

                    {/* Price + Meta */}
                    <div className="mt-4">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-display text-[30px] sm:text-[32px] font-extrabold tracking-tight tabular-nums leading-none text-[#211A31]">
                          {computedPrice}
                        </span>
                        {activeAmount != null && (
                          <span className="font-body text-xs font-medium text-[#746D7E]">
                            {periodLabel}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-body text-[10.5px] font-medium text-[#746D7E]">
                        {meta}
                      </p>
                      {(yearlyNote || subMeta) && (
                        <p className="mt-1.5 font-body text-[10.5px] text-[#746D7E]">
                          {yearlyNote || subMeta}
                        </p>
                      )}
                    </div>

                    {/* Deep Purple CTA Button */}
                    <div className="mt-4">
                      <a
                        href="#contact"
                        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full font-body text-xs font-bold bg-[#32136F] text-white shadow-[0_8px_18px_-6px_rgba(50,19,111,0.45)] transition-all duration-200 hover:bg-[#4B2A92] hover:scale-[1.02]"
                      >
                        <span>{cta}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>

                    {/* Divider */}
                    <div className="my-4 h-px w-full bg-[#EEEAFF]" />

                    {/* Feature Checklist */}
                    <ul className="flex flex-col gap-2">
                      {features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 font-body text-[11.5px] leading-snug text-[#211A31]"
                        >
                          <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#4B2A92]" strokeWidth={2.8} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* Optional Bottom Link */}
        {industryConfig.footerLabel && (
          <div className="mt-5 flex justify-center">
            {industryConfig.isRoute ? (
              <Link
                to={industryConfig.footerHref}
                className="inline-flex items-center gap-1.5 font-body text-xs font-bold text-[#32136F] hover:text-[#4B2A92] transition-colors"
              >
                <span>{industryConfig.footerLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#4B2A92]" />
              </Link>
            ) : (
              <a
                href={industryConfig.footerHref}
                className="inline-flex items-center gap-1.5 font-body text-xs font-bold text-[#32136F] hover:text-[#4B2A92] transition-colors"
              >
                <span>{industryConfig.footerLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#4B2A92]" />
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
