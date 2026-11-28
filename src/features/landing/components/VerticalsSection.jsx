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
    imageAlt: 'Glowing amber-gold AI cubes 3D render',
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
      <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(232,185,79,0.34)_0%,rgba(254,240,138,0.14)_52%,transparent_75%)] blur-xl" />
      <svg viewBox="0 0 260 260" className="w-full h-full" fill="none">
        <defs>
          <radialGradient id="orbSphere" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#F2C879" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#F4A900" stopOpacity="0.45" />
          </radialGradient>
        </defs>
        <circle cx="130" cy="124" r="72" fill="url(#orbSphere)" stroke="#D99500" strokeOpacity="0.55" strokeWidth="1.4" />
        <ellipse cx="130" cy="124" rx="46" ry="72" stroke="#D99500" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 3" />
        <ellipse cx="130" cy="124" rx="72" ry="26" stroke="#D99500" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 3" />
        <ellipse cx="130" cy="124" rx="22" ry="72" stroke="#D99500" strokeOpacity="0.3" strokeWidth="0.9" />
        <ellipse
          cx="130"
          cy="128"
          rx="112"
          ry="25"
          transform="rotate(-14 130 128)"
          stroke="#0A0A0A"
          strokeOpacity="0.45"
          strokeWidth="1.8"
        />
        <circle cx="94" cy="94" r="2.6" fill="#0A0A0A" />
        <circle cx="154" cy="108" r="2.6" fill="#0A0A0A" />
        <circle cx="116" cy="146" r="2.4" fill="#D99500" />
        <circle cx="164" cy="142" r="2" fill="#D99500" />
      </svg>
    </div>
  );
}

/** Top-right tilted glowing AI microchip with orbital ring */
function BackgroundOrbitalAIChip() {
  return (
    <div
      className="pointer-events-none hidden md:block absolute -top-3 right-0 lg:right-4 w-[160px] lg:w-[200px] h-[160px] lg:h-[200px] opacity-75 animate-ai-head-drift z-0"
      aria-hidden="true"
    >
      <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(232,185,79,0.34)_0%,rgba(254,240,138,0.16)_54%,transparent_76%)] blur-xl" />
      <svg viewBox="0 0 260 260" className="w-full h-full drop-shadow-[0_12px_24px_rgba(10,10,10,0.16)]" fill="none">
        <ellipse
          cx="130"
          cy="126"
          rx="104"
          ry="28"
          transform="rotate(-12 130 126)"
          stroke="#D99500"
          strokeOpacity="0.55"
          strokeWidth="1.8"
        />
        <g transform="rotate(-12 130 122)">
          <g stroke="#0A0A0A" strokeOpacity="0.75" strokeWidth="3.2" strokeLinecap="round">
            <path d="M106 72V58 M122 72V58 M138 72V58 M154 72V58" />
            <path d="M106 172V186 M122 172V186 M138 172V186 M154 172V186" />
            <path d="M82 98H68 M82 114H68 M82 130H68 M82 146H68" />
            <path d="M178 98H192 M178 114H192 M178 130H192 M178 146H192" />
          </g>
          <rect x="82" y="74" width="90" height="90" rx="18" fill="#0A0A0A" stroke="#F4A900" strokeWidth="2.4" />
          <rect x="90" y="82" width="74" height="74" rx="13" stroke="#F4A900" strokeOpacity="0.4" strokeWidth="1.2" />
          <text
            x="127"
            y="133"
            textAnchor="middle"
            fill="#F4A900"
            fontSize="36"
            fontWeight="700"
            fontFamily="Poppins, sans-serif"
          >
            AI
          </text>
        </g>
        <circle cx="208" cy="96" r="3.5" fill="#F4A900" className="animate-gif-pulse" />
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
      className="relative z-20 w-7 h-7 rounded-full bg-white border border-[#E6E2D8] shadow-sm text-[#0A0A0A] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-[#F4A900] group-hover:border-[#F4A900] group-hover:translate-x-0.5"
    >
      <ArrowRight className="w-3.5 h-3.5" />
    </Link>
  ) : (
    <a
      href={href}
      aria-label={`Explore ${title}`}
      className="relative z-20 w-7 h-7 rounded-full bg-white border border-[#E6E2D8] shadow-sm text-[#0A0A0A] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-[#F4A900] group-hover:border-[#F4A900] group-hover:translate-x-0.5"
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
      <article className="group relative h-full overflow-hidden rounded-[22px] bg-white border border-[#E6E2D8] shadow-[0_14px_34px_-10px_rgba(10,10,10,0.08)] flex flex-col transition-all duration-200 hover:-translate-y-1 hover:border-[#E8B94F] hover:shadow-[0_22px_46px_-12px_rgba(244,169,0,0.22)]">
        {/* Top Visual Banner Area */}
      <div className="relative h-[108px] w-full overflow-hidden bg-[radial-gradient(ellipse_at_72%_25%,#FDF4DC_0%,#FAF8F2_56%,#FFFFFF_100%)] px-4 pt-3 pb-2.5 flex items-end justify-between">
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

        {/* Bottom-Left Electric Yellow Icon Badge */}
        <span className="relative z-10 w-11 h-11 rounded-[13px] bg-[#F4A900] text-[#0A0A0A] border border-[#0A0A0A]/15 flex items-center justify-center shadow-[0_8px_18px_-4px_rgba(244,169,0,0.45)] animate-gif-float">
          <Icon className="w-5 h-5" />
        </span>

        {/* Top-Right Circular Arrow Button */}
        <div className="self-start relative z-10">{arrowControl}</div>
      </div>

      {/* Card Body */}
      <div className="px-4 pt-2 pb-4 flex-1 flex flex-col justify-between gap-3 bg-white">
        <div>
          <h3 className="font-display text-[15.5px] xl:text-[16px] font-bold text-[#0A0A0A] leading-tight">
            {title}
          </h3>
          <p className="font-body text-[11px] font-medium text-[#4B4B48] mt-0.5">
            {tag}
          </p>
          <p className="font-body text-[11.5px] leading-[1.45] text-[#4B4B48] mt-2">
            {desc}
          </p>
        </div>

        {/* Bottom Uniform 2-Column Pill Grid */}
        <div className="grid grid-cols-2 gap-1.5 pt-0.5">
          {features.map(({ label, Icon: PillIcon }) => (
            <div
              key={label}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[10px] bg-[#FAF8F2] border border-[#E6E2D8] text-[10px] font-medium text-[#0A0A0A] leading-tight transition-colors group-hover:border-[#E8B94F] ${
                label.length > 26 ? 'col-span-2' : ''
              }`}
            >
              <PillIcon className="w-3.5 h-3.5 text-[#D99500] shrink-0" />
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
      className="relative w-full overflow-hidden bg-[#FAF8F2] border-b border-[#E6E2D8] py-8 sm:py-10 lg:py-11"
    >
      {/* Subtle golden wave curves */}
      <svg
        viewBox="0 0 1440 540"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M920 240 C 1100 130, 1280 210, 1480 95 L 1480 540 L 0 540 L 0 460 C 260 415, 520 515, 860 445 C 1140 390, 1290 295, 1480 330 Z"
          fill="#FDF4DC"
          fillOpacity="0.45"
        />
        <path
          d="M-40 485 C 280 435, 580 530, 920 465 C 1180 415, 1320 485, 1480 420"
          stroke="#F4A900"
          strokeOpacity="0.3"
          strokeWidth="1.6"
        />
      </svg>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <BackgroundOrbitalGlobe />
        <BackgroundOrbitalAIChip />

        {/* Centered Header */}
        <div className="relative z-10 flex flex-col items-center text-center mb-5 sm:mb-7">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FDF4DC] border border-[#F2C879] shadow-sm font-body text-[10.5px] sm:text-[11px] font-bold tracking-[0.12em] uppercase text-[#0A0A0A]">
            <Layers className="w-3.5 h-3.5 text-[#D99500]" />
            One Core. Specialist Industry Packs.
          </span>

          <h2 className="mt-2.5 font-serif text-3xl sm:text-[40px] lg:text-[44px] font-bold tracking-tight leading-[1.12] text-[#0A0A0A]">
            Your industry has its own rules.
            <br />
            <span className="relative inline-block italic font-bold text-[#0A0A0A] pr-1.5">
              VEERHA
              <svg
                viewBox="0 0 180 12"
                className="absolute left-0 -bottom-1 w-full h-2.5 text-[#F4A900]"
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
            <span className="inline-block ml-1 text-[#F4A900] text-2xl align-middle animate-pulse" aria-hidden="true">✦</span>
          </h2>

          <p className="mt-2.5 font-body text-xs sm:text-[13.5px] leading-relaxed text-[#4B4B48] max-w-2xl px-2">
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
