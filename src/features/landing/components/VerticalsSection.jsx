import { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  Layers,
  BedDouble,
  ShoppingCart,
  Home,
  Car,
  Hotel,
  Users,
  Calendar,
  Building2,
  Tags,
  KeyRound,
  RefreshCw,
  ClipboardList,
  Repeat,
  CreditCard,
  LayoutGrid,
  GitBranch,
  UserCheck,
  MapPin,
  Search,
  BarChart2,
  FileText,
  CalendarCheck,
  MessageSquare,
  GitMerge,
  FileCheck2,
  UserCircle2,
  Star,
  Plug,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  BookOpen,
  Send,
  BarChart3,
  Briefcase,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import verticalHotels from '@/assets/vertical-hotels.jpg';
import verticalCommerce from '@/assets/vertical-commerce.jpg';
import verticalRealty from '@/assets/vertical-realty.jpg';
import verticalMobility from '@/assets/vertical-mobility.jpg';
import verticalStays from '@/assets/vertical-stays.jpg';
import verticalServicesLaptop from '@/assets/ai-laptop-dashboard.jpg';
import verticalEnterprise from '@/assets/vertical-enterprise.jpg';

const ROW_ONE_VERTICALS = [
  {
    id: 'mobility',
    title: 'Mobility',
    tag: 'VEERHA Mobility',
    desc: 'Match cars, bikes, boats and yachts to buyers, share quotations and book visits without losing the follow-up.',
    Icon: Car,
    image: verticalMobility,
    imageAlt: 'Modern white sedan car 3D render',
    href: '#contact',
    features: [
      { label: 'Vehicle enquiries', Icon: Search },
      { label: 'Live inventory', Icon: BarChart2 },
      { label: 'Quotations', Icon: FileText },
      { label: 'Visit booking', Icon: CalendarCheck },
      { label: 'Follow-ups', Icon: Repeat },
    ],
  },
  {
    id: 'stays',
    title: 'Vacation Rentals & Stays',
    tag: 'VEERHA Stays',
    desc: 'Help hosts and property managers respond faster and stay on top of guest communication.',
    Icon: Hotel,
    image: verticalStays,
    imageAlt: 'Luxury vacation villa with pool 3D render',
    href: '#contact',
    features: [
      { label: 'Enquiry management', Icon: Calendar },
      { label: 'Availability workflows', Icon: Tags },
      { label: 'Guest messaging', Icon: MessageSquare },
      { label: 'Booking follow-up', Icon: Layers },
      { label: 'Upsell campaigns', Icon: TrendingUp },
    ],
  },
  {
    id: 'services',
    title: 'Services & Agencies',
    tag: 'VEERHA General',
    desc: 'For teams that sell through conversations, appointments, proposals and ongoing relationships.',
    Icon: Users,
    image: verticalServicesLaptop,
    imageAlt: 'Laptop displaying VEERHA AI dashboard',
    href: '#contact',
    features: [
      { label: 'Appointment booking', Icon: CalendarCheck },
      { label: 'Proposal follow-up', Icon: FileCheck2 },
      { label: 'Customer account history', Icon: UserCircle2 },
      { label: 'Review requests', Icon: Star },
      { label: 'Drip marketing', Icon: Send },
    ],
  },
  {
    id: 'enterprise',
    title: 'Custom Business Workflows',
    tag: 'VEERHA Enterprise',
    desc: 'Adapt roles, integrations and automations to fit complex processes across teams or locations.',
    Icon: Layers,
    image: verticalEnterprise,
    imageAlt: 'Glowing deep purple AI cubes 3D render',
    href: '#contact',
    features: [
      { label: 'Custom integrations', Icon: Plug },
      { label: 'Multi-location', Icon: GitMerge },
      { label: 'Advanced permissions', Icon: ShieldCheck },
      { label: 'Custom reports', Icon: BarChart3 },
      { label: 'Workflow design', Icon: SlidersHorizontal },
    ],
  },
];

const ROW_TWO_VERTICALS = [
  {
    id: 'hotels',
    title: 'Hotels & Hospitality',
    tag: 'VEERHA Hospitality',
    desc: 'Manage the guest journey from first enquiry to repeat stay, with hotel operations connected to sales.',
    Icon: BedDouble,
    image: verticalHotels,
    imageAlt: 'Modern boutique hotel 3D render',
    href: '#contact',
    features: [
      { label: 'Channel manager', Icon: Calendar },
      { label: 'Room inventory', Icon: Building2 },
      { label: 'Rates & availability', Icon: Tags },
      { label: 'Booking engine', Icon: KeyRound },
      { label: 'Guest profiles', Icon: UserCircle2 },
      { label: 'OTA sync', Icon: RefreshCw },
      { label: 'Repeat-stay campaigns', Icon: Sparkles },
    ],
  },
  {
    id: 'commerce',
    title: 'E-commerce & Retail',
    tag: 'VEERHA Commerce',
    desc: 'Bring online orders, store activity and customer engagement closer together.',
    Icon: ShoppingCart,
    image: verticalCommerce,
    imageAlt: 'E-commerce shopping cart and parcels 3D render',
    href: '/commerce',
    isRoute: true,
    features: [
      { label: 'Online + offline inventory sync', Icon: RefreshCw },
      { label: 'Order management', Icon: ClipboardList },
      { label: 'Abandoned cart follow-up', Icon: ShoppingCart },
      { label: 'Product catalogue', Icon: BookOpen },
      { label: 'Repeat purchase flows', Icon: Repeat },
      { label: 'Payment updates', Icon: CreditCard },
    ],
  },
  {
    id: 'realty',
    title: 'Real Estate',
    tag: 'VEERHA Realty',
    desc: 'Respond to property enquiries, qualify buyer intent and organise site visits.',
    Icon: Home,
    image: verticalRealty,
    imageAlt: 'Luxury residential apartment 3D render',
    href: '#contact',
    features: [
      { label: 'Property catalogue', Icon: LayoutGrid },
      { label: 'Lead distribution', Icon: GitBranch },
      { label: 'Buyer qualification', Icon: UserCheck },
      { label: 'Site visit scheduling', Icon: MapPin },
      { label: 'Broker follow-ups', Icon: Briefcase },
      { label: 'Project pipelines', Icon: BarChart2 },
    ],
  },
];

/** Top-left glowing globe with tilted orbital ring */
function BackgroundOrbitalGlobe() {
  return (
    <div
      className="pointer-events-none hidden md:block absolute -top-3 left-0 lg:left-4 w-[160px] lg:w-[200px] h-[160px] lg:h-[200px] opacity-65 animate-ai-globe-spin z-0"
      aria-hidden="true"
    >
      <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(75,42,146,0.22)_0%,rgba(238,234,255,0.3)_52%,transparent_75%)] blur-xl" />
      <svg viewBox="0 0 260 260" className="w-full h-full" fill="none">
        <defs>
          <radialGradient id="orbSphere" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#EEEAFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#4B2A92" stopOpacity="0.45" />
          </radialGradient>
        </defs>
        <circle cx="130" cy="124" r="72" fill="url(#orbSphere)" stroke="#4B2A92" strokeOpacity="0.5" strokeWidth="1.4" />
        <ellipse cx="130" cy="124" rx="46" ry="72" stroke="#4B2A92" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 3" />
        <ellipse cx="130" cy="124" rx="72" ry="26" stroke="#4B2A92" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 3" />
        <ellipse cx="130" cy="124" rx="22" ry="72" stroke="#4B2A92" strokeOpacity="0.28" strokeWidth="0.9" />
        <ellipse
          cx="130"
          cy="128"
          rx="112"
          ry="25"
          transform="rotate(-14 130 128)"
          stroke="#211A31"
          strokeOpacity="0.4"
          strokeWidth="1.8"
        />
        <circle cx="94" cy="94" r="2.6" fill="#211A31" />
        <circle cx="154" cy="108" r="2.6" fill="#211A31" />
        <circle cx="116" cy="146" r="2.4" fill="#32136F" />
        <circle cx="164" cy="142" r="2" fill="#4B2A92" />
      </svg>
    </div>
  );
}

/** Top-right frosted lavender VEERHA Connected Industry Packs hub with orbital ring */
function BackgroundOrbitalPlatformHub() {
  return (
    <div
      className="pointer-events-none hidden md:block absolute -top-3 right-0 lg:right-4 w-[165px] lg:w-[205px] h-[165px] lg:h-[205px] opacity-80 animate-ai-head-drift z-0"
      aria-hidden="true"
    >
      <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(75,42,146,0.2)_0%,rgba(238,234,255,0.34)_54%,transparent_76%)] blur-xl" />
      <svg viewBox="0 0 260 260" className="w-full h-full drop-shadow-[0_12px_24px_rgba(33,26,49,0.12)]" fill="none">
        <defs>
          <radialGradient id="hubPlateGrad" cx="38%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#EEEAFF" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#8B6CD9" stopOpacity="0.55" />
          </radialGradient>
          <linearGradient id="hubCoreGrad" x1="82" y1="74" x2="174" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4B2A92" />
            <stop offset="100%" stopColor="#32136F" />
          </linearGradient>
        </defs>

        {/* Orbital ellipses matching left globe */}
        <ellipse
          cx="130"
          cy="128"
          rx="106"
          ry="28"
          transform="rotate(-12 130 128)"
          stroke="#4B2A92"
          strokeOpacity="0.45"
          strokeWidth="1.6"
        />
        <ellipse
          cx="130"
          cy="128"
          rx="84"
          ry="22"
          transform="rotate(24 130 128)"
          stroke="#8B6CD9"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />

        {/* Stacked isometric VEERHA Core platform layers */}
        <path
          d="M130 182L70 149L130 116L190 149L130 182Z"
          fill="#DDD6F8"
          stroke="#4B2A92"
          strokeOpacity="0.45"
          strokeWidth="1.4"
        />
        <path
          d="M130 156L70 123L130 90L190 123L130 156Z"
          fill="url(#hubPlateGrad)"
          stroke="#4B2A92"
          strokeOpacity="0.6"
          strokeWidth="1.5"
        />
        <path
          d="M130 130L70 97L130 64L190 97L130 130Z"
          fill="url(#hubCoreGrad)"
          stroke="#EEEAFF"
          strokeOpacity="0.85"
          strokeWidth="1.6"
        />

        {/* Minimal VEERHA V mark on top plate */}
        <path
          d="M117 90L130 108L143 90"
          stroke="#FFFDFB"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Orbiting Industry Pack Nodes (Commerce · Realty · CRM · Fleet) */}
        <g className="animate-gif-pulse" style={{ transformOrigin: '52px 116px' }}>
          <circle cx="52" cy="116" r="11" fill="#FFFFFF" stroke="#4B2A92" strokeWidth="1.5" />
          <rect x="47" y="112" width="10" height="8" rx="1.8" stroke="#32136F" strokeWidth="1.5" />
        </g>

        <g className="animate-gif-float">
          <circle cx="206" cy="100" r="12" fill="#FFFFFF" stroke="#4B2A92" strokeWidth="1.5" />
          <path d="M200 101L206 95.5L212 101V106H200V101Z" stroke="#32136F" strokeWidth="1.5" strokeLinejoin="round" />
        </g>

        <circle cx="192" cy="166" r="10" fill="#EEEAFF" stroke="#4B2A92" strokeWidth="1.4" />
        <circle cx="192" cy="164" r="2.2" fill="#32136F" />
        <path d="M187.5 170.5C188.2 168.5 189.9 167.8 192 167.8C194.1 167.8 195.8 168.5 196.5 170.5" stroke="#32136F" strokeWidth="1.5" strokeLinecap="round" />

        <circle cx="72" cy="166" r="3.5" fill="#4B2A92" className="animate-gif-pulse" />
      </svg>
    </div>
  );
}

function VerticalCard({ item, index, visible }) {
  const { title, tag, desc, Icon, image, imageAlt, href, isRoute, features } = item;

  const arrowControl = isRoute ? (
    <Link
      to={href}
      aria-label={`Explore ${title}`}
      className="relative z-20 w-7 h-7 rounded-full bg-white border border-[#EEEAFF] shadow-sm text-[#211A31] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-[#32136F] group-hover:text-white group-hover:border-[#32136F] group-hover:translate-x-0.5"
    >
      <ArrowRight className="w-3.5 h-3.5" />
    </Link>
  ) : (
    <a
      href={href}
      aria-label={`Explore ${title}`}
      className="relative z-20 w-7 h-7 rounded-full bg-white border border-[#EEEAFF] shadow-sm text-[#211A31] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-[#32136F] group-hover:text-white group-hover:border-[#32136F] group-hover:translate-x-0.5"
    >
      <ArrowRight className="w-3.5 h-3.5" />
    </a>
  );

  return (
    <div
      style={{ transitionDelay: `${index * 200}ms` }}
      className={`h-full transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-[0.97]'
      }`}
    >
      <article className="group relative h-full overflow-hidden rounded-[22px] bg-white border border-[#EEEAFF] shadow-[0_14px_34px_-10px_rgba(33,26,49,0.08)] flex flex-col transition-all duration-200 hover:-translate-y-1 hover:border-[#4B2A92] hover:shadow-[0_22px_46px_-12px_rgba(50,19,111,0.20)]">
        {/* Top Visual Banner Area */}
      <div className="relative h-[108px] w-full overflow-hidden bg-[radial-gradient(ellipse_at_72%_25%,#EEEAFF_0%,#FFFDFB_56%,#FFFFFF_100%)] px-4 pt-3 pb-2.5 flex items-end justify-between">
        <div className="absolute inset-y-0 right-1 w-[72%] flex items-center justify-end pointer-events-none">
          <img
            src={image}
            alt={imageAlt}
            className="h-[115%] w-auto max-w-full object-contain object-right mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, black 26%, black 96%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 26%, black 96%, transparent 100%)',
            }}
          />
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-7 bg-gradient-to-t from-white via-white/70 to-transparent"
          aria-hidden="true"
        />

        {/* Bottom-Left Deep Purple Icon Badge */}
        <span className="relative z-10 w-11 h-11 rounded-[13px] bg-[#32136F] text-white border border-[#4B2A92] flex items-center justify-center shadow-[0_8px_18px_-4px_rgba(50,19,111,0.45)] animate-gif-float">
          <Icon className="w-5 h-5" />
        </span>

        {/* Top-Right Circular Arrow Button */}
        <div className="self-start relative z-10">{arrowControl}</div>
      </div>

      {/* Card Body */}
      <div className="px-4 pt-2 pb-4 flex-1 flex flex-col justify-between gap-3 bg-white">
        <div>
          <h3 className="font-display text-[15.5px] xl:text-[16px] font-bold text-[#211A31] leading-tight">
            {title}
          </h3>
          <p className="font-body text-[11px] font-medium text-[#746D7E] mt-0.5">
            {tag}
          </p>
          <p className="font-body text-[11.5px] leading-[1.45] text-[#746D7E] mt-2">
            {desc}
          </p>
        </div>

        {/* Bottom Uniform 2-Column Pill Grid */}
        <div className="grid grid-cols-2 gap-1.5 pt-0.5">
          {features.map(({ label, Icon: PillIcon }) => (
            <div
              key={label}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[10px] bg-[#F6F3FF] border border-[#EEEAFF] text-[10px] font-medium text-[#211A31] leading-tight transition-colors group-hover:border-[#4B2A92]/60 ${
                label.length > 26 ? 'col-span-2' : ''
              }`}
            >
              <PillIcon className="w-3.5 h-3.5 text-[#4B2A92] shrink-0" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
      </article>
    </div>
  );
}

export default function VerticalsSection() {
  const sectionRef = useRef(null);
  const [cardsVisible, setCardsVisible] = useState(false);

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
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="verticals"
      className="relative w-full overflow-hidden bg-[#FFFDFB] border-b border-[#EEEAFF] py-8 sm:py-10 lg:py-11"
    >
      {/* Subtle lavender wave curves */}
      <svg
        viewBox="0 0 1440 540"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M920 240 C 1100 130, 1280 210, 1480 95 L 1480 540 L 0 540 L 0 460 C 260 415, 520 515, 860 445 C 1140 390, 1290 295, 1480 330 Z"
          fill="#F6F3FF"
        />
        <path
          d="M-40 485 C 280 435, 580 530, 920 465 C 1180 415, 1320 485, 1480 420"
          stroke="#4B2A92"
          strokeOpacity="0.22"
          strokeWidth="1.6"
        />
      </svg>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <BackgroundOrbitalGlobe />
        <BackgroundOrbitalPlatformHub />

        {/* Centered Header */}
        <div className="relative z-10 flex flex-col items-center text-center mb-5 sm:mb-7">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EEEAFF] border border-[#DDD6F8] shadow-sm font-body text-[10.5px] sm:text-[11px] font-bold tracking-[0.12em] uppercase text-[#32136F]">
            <Layers className="w-3.5 h-3.5 text-[#4B2A92]" />
            One Core. Specialist Industry Packs.
          </span>

          <h2 className="mt-2.5 font-serif text-3xl sm:text-[40px] lg:text-[44px] font-bold tracking-tight leading-[1.12] text-[#211A31]">
            Your industry has its own rules.
            <br />
            <span className="relative inline-block italic font-bold text-[#32136F] pr-1.5">
              VEERHA
              <svg
                viewBox="0 0 180 12"
                className="absolute left-0 -bottom-1 w-full h-2.5 text-[#4B2A92]"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8.5C46 3.5 126 2 178 6.5"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            gets that
            <span className="inline-block ml-1 text-[#4B2A92] text-2xl align-middle animate-pulse" aria-hidden="true">✦</span>
          </h2>

          <p className="mt-2.5 font-body text-xs sm:text-[13.5px] leading-relaxed text-[#746D7E] max-w-2xl px-2">
            Use the same AI-powered foundation with workflows and operational tools tailored to your
            business model.
          </p>
        </div>

        {/* Row 1: 4 Equal Cards (Staggered One-by-One Reveal 0..3) */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 xl:gap-4">
          {ROW_ONE_VERTICALS.map((item, idx) => (
            <VerticalCard key={item.id} item={item} index={idx} visible={cardsVisible} />
          ))}
        </div>

        {/* Row 2: 3 Centered Wider Cards (Staggered One-by-One Reveal 4..6) */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-3.5 xl:gap-4 mt-3.5 xl:mt-4 lg:max-w-[92%] lg:mx-auto">
          {ROW_TWO_VERTICALS.map((item, idx) => (
            <VerticalCard
              key={item.id}
              item={item}
              index={ROW_ONE_VERTICALS.length + idx}
              visible={cardsVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
