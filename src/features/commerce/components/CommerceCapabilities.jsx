import { useState, useEffect, useRef } from 'react';
import {
  Store,
  Tag,
  Users,
  Mail,
  Gift,
  Truck,
  ArrowRight,
  MessageCircle,
  Layers,
  Plug,
  Check,
  Info,
} from 'lucide-react';
import {
  STOREFRONT_CAPABILITIES,
  INBOUND_CHANNELS,
  WORKFLOW_STEPS,
} from '@/features/commerce/data/commerceData';
import storefrontHeaderVisual from '@/assets/storefront-header-visual.jpg';
import capInventory from '@/assets/cap-inventory.jpg';
import capCatalogue from '@/assets/cap-catalogue.jpg';
import capCrm from '@/assets/cap-crm.jpg';
import capMarketing from '@/assets/cap-marketing.jpg';
import capLoyalty from '@/assets/cap-loyalty.jpg';
import capShipping from '@/assets/cap-shipping.jpg';

const CAPABILITY_MEDIA = [
  { Icon: Store, image: capInventory },
  { Icon: Tag, image: capCatalogue },
  { Icon: Users, image: capCrm },
  { Icon: Mail, image: capMarketing },
  { Icon: Gift, image: capLoyalty },
  { Icon: Truck, image: capShipping },
];

function StepIllustration({ idx, isActive }) {
  const floatCls = isActive ? 'animate-gif-float' : 'group-hover:scale-110 transition-transform duration-300';

  if (idx === 0) {
    // 01: Instant Answer — cute headphones robot head + blinking eyes + sparkle rays
    return (
      <svg viewBox="0 0 64 56" className={`w-14 h-12 ${floatCls}`} fill="none" aria-hidden="true">
        <path d="M51 11L55 7M54 16H59M47 8V4" stroke="#F4A900" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="32" y1="8" x2="32" y2="14" stroke="#0A0A0A" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="32" cy="7" r="2.8" fill="#F4A900" stroke="#0A0A0A" strokeWidth="1.6" />
        <rect x="12" y="21" width="5" height="14" rx="2.5" fill="#F4A900" stroke="#0A0A0A" strokeWidth="1.8" />
        <rect x="47" y="21" width="5" height="14" rx="2.5" fill="#F4A900" stroke="#0A0A0A" strokeWidth="1.8" />
        <rect x="17" y="14" width="30" height="27" rx="8" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="2.4" />
        <g className="animate-gif-blink">
          <circle cx="26" cy="26" r="2.6" fill="#0A0A0A" />
          <circle cx="38" cy="26" r="2.6" fill="#0A0A0A" />
        </g>
        <path d="M27 33C29 35.5 35 35.5 37 33" stroke="#0A0A0A" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    );
  }
  if (idx === 1) {
    // 02: Products Shared — shopping bag + amber plus badge
    return (
      <svg viewBox="0 0 64 56" className={`w-14 h-12 ${floatCls}`} fill="none" aria-hidden="true">
        <path d="M23 19V15C23 10.6 26.6 7 31 7C35.4 7 39 10.6 39 15V19" stroke="#0A0A0A" strokeWidth="2.3" strokeLinecap="round" />
        <rect x="16" y="18" width="30" height="28" rx="4" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="2.3" />
        <circle cx="44" cy="39" r="9" fill="#F4A900" stroke="#FFFFFF" strokeWidth="2" />
        <path d="M44 35V43M40 39H48" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (idx === 2) {
    // 03: Order in Chat — cart + amber check badge
    return (
      <svg viewBox="0 0 64 56" className={`w-14 h-12 ${floatCls}`} fill="none" aria-hidden="true">
        <path d="M10 13H17L22 35H46L50 19H19" stroke="#0A0A0A" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="43" r="3" fill="#0A0A0A" />
        <circle cx="43" cy="43" r="3" fill="#0A0A0A" />
        <circle cx="46" cy="18" r="8.5" fill="#F4A900" stroke="#FFFFFF" strokeWidth="2" className={isActive ? 'animate-pulse' : ''} />
        <path d="M42.5 18.2L44.8 20.5L49.5 15.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (idx === 3) {
    // 04: Cart Recovery — WhatsApp bubble + circular refresh amber cart
    return (
      <svg viewBox="0 0 64 56" className={`w-14 h-12 ${floatCls}`} fill="none" aria-hidden="true">
        <circle cx="23" cy="21" r="11" fill="#FFFFFF" stroke="#22C55E" strokeWidth="2.3" />
        <path d="M18 30L15 35L21 32" fill="#FFFFFF" stroke="#22C55E" strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M19.5 17.5C19.5 21.5 22.8 24.8 26.8 24.8" stroke="#22C55E" strokeWidth="2.3" strokeLinecap="round" />
        <circle cx="41" cy="34" r="12" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.9" strokeDasharray="3 2" />
        <path d="M35 30H46L44.5 37H36.5L35 30Z" fill="#F4A900" stroke="#0A0A0A" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="38" cy="41" r="1.5" fill="#0A0A0A" />
        <circle cx="43.5" cy="41" r="1.5" fill="#0A0A0A" />
      </svg>
    );
  }
  if (idx === 4) {
    // 05: Order Updates — delivery truck with warm amber location pin
    return (
      <svg viewBox="0 0 64 56" className={`w-14 h-12 ${floatCls}`} fill="none" aria-hidden="true">
        <rect x="8" y="16" width="29" height="22" rx="3" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="2.3" />
        <path d="M37 22H47L53 29V38H37V22Z" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="2.3" strokeLinejoin="round" />
        <circle cx="19" cy="41" r="4" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="2.3" />
        <circle cx="45" cy="41" r="4" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="2.3" />
        <path
          d="M22.5 19C19.5 19 17 21.4 17 24.4C17 28.4 22.5 34 22.5 34C22.5 34 28 28.4 28 24.4C28 21.4 25.5 19 22.5 19Z"
          fill="#F4A900"
        />
        <circle cx="22.5" cy="24.2" r="2" fill="#FFFFFF" />
      </svg>
    );
  }
  // 06: Repeat Order — circular arrows around warm amber shopping bag
  return (
    <svg viewBox="0 0 64 56" className={`w-14 h-12 ${floatCls}`} fill="none" aria-hidden="true">
      <path d="M16 25C17.5 16.5 24.8 10 33.5 10C39.2 10 44.3 12.7 47.5 17" stroke="#0A0A0A" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M43.5 17.5H48.5V12.5" stroke="#0A0A0A" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M48 31C46.5 39.5 39.2 46 30.5 46C24.8 46 19.7 43.3 16.5 39" stroke="#0A0A0A" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M20.5 38.5H15.5V43.5" stroke="#0A0A0A" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="25" y="23" width="14" height="13" rx="2.5" fill="#F4A900" />
      <path d="M28.5 23V21C28.5 19.1 30.1 17.5 32 17.5C33.9 17.5 35.5 19.1 35.5 21V23" stroke="#0A0A0A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ChannelBrandIcon({ name }) {
  if (name === 'Instagram') {
    return (
      <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#C13584] text-white flex items-center justify-center shrink-0 shadow-sm">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
      </span>
    );
  }
  if (name === 'WhatsApp') {
    return (
      <span className="w-8 h-8 rounded-lg bg-[#25D366]/15 text-[#16A34A] flex items-center justify-center shrink-0">
        <MessageCircle className="w-4 h-4 fill-[#25D366]/20" />
      </span>
    );
  }
  if (name === 'Meta ads') {
    return (
      <span className="w-8 h-8 rounded-lg bg-[#FDF4DC] border border-[#F2C879] text-[#D99500] flex items-center justify-center shrink-0 font-bold text-base">
        ∞
      </span>
    );
  }
  return (
    <span className="w-8 h-8 rounded-lg bg-[#F4A900] text-white flex items-center justify-center shrink-0 shadow-sm">
      <Store className="w-4 h-4" />
    </span>
  );
}

export default function CommerceCapabilities() {
  const [activeStep, setActiveStep] = useState(0);
  const [cardsVisible, setCardsVisible] = useState(false);
  const cardsSectionRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = cardsSectionRef.current;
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

  return (
    <>
      {/* 6-Card Storefront Capabilities */}
      <section
        ref={cardsSectionRef}
        className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAF8F2] via-[#FDFBF6] to-[#F7F1E1] border-y border-[#E6E2D8] py-14 sm:py-16"
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-9">
          {/* Top Split Header matching reference layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-3">
                <span className="w-8 sm:w-12 h-px bg-[#D99500]/70" aria-hidden="true" />
                <span className="font-body text-[10.5px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-[#0A0A0A]">
                  FROM FIRST CLICK TO REPEAT PURCHASE
                </span>
                <span className="w-8 sm:w-12 h-px bg-[#D99500]/70" aria-hidden="true" />
              </div>

              <h2 className="mt-3.5 font-serif text-3xl sm:text-[40px] lg:text-[44px] font-bold leading-[1.12] tracking-tight text-[#0A0A0A]">
                Your VEERHA storefront is online.
                <br />
                <span className="relative inline-block text-[#D99500]">
                  Your sales follow-up should be too.
                  <svg
                    viewBox="0 0 360 14"
                    className="absolute left-0 -bottom-1.5 w-full h-3 text-[#F4A900]"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 10C110 3 245 2 358 6"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeDasharray="10 4"
                      className="animate-dash-flow"
                    />
                  </svg>
                </span>
              </h2>

              <p className="mt-4 font-body text-xs sm:text-[13.5px] leading-relaxed text-[#4B4B48] max-w-xl">
                The tools behind the store: stock, catalogue, customers, marketing, offers and
                delivery, in one workflow.
              </p>
            </div>

            {/* Right Animated Storefront Studio Vignette */}
            <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
              <div className="animate-gif-float relative w-full max-w-[410px] select-none group">
                <img
                  src={storefrontHeaderVisual}
                  alt="VEERHA Commerce storefront cart and shopping bags"
                  className="w-full h-auto object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  style={{
                    maskImage: 'radial-gradient(closest-side, black 78%, transparent 100%)',
                    WebkitMaskImage:
                      'radial-gradient(closest-side, black 78%, transparent 100%)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* 6 Animated Split Cards (Content Left + Studio Image Right) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {STOREFRONT_CAPABILITIES.map((cap, idx) => {
              const media = CAPABILITY_MEDIA[idx] || CAPABILITY_MEDIA[0];
              const Icon = media.Icon;
              return (
                <div
                  key={cap.title}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                  className={`transition-all duration-700 ease-out ${
                    cardsVisible
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-6 scale-[0.98]'
                  }`}
                >
                  <article className="group h-full rounded-2xl bg-white border border-[#E6E2D8] p-4 sm:p-5 flex items-stretch justify-between gap-3.5 shadow-[0_12px_30px_-14px_rgba(10,10,10,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F4A900] hover:shadow-[0_24px_48px_-14px_rgba(244,169,0,0.28)]">
                    {/* Left Text & CTA Pill */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-3.5">
                      <div className="flex flex-col gap-2">
                        <span className="w-10 h-10 rounded-xl bg-[#FDF4DC] border border-[#F2C879]/80 text-[#D99500] flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#F4A900] group-hover:text-[#0A0A0A] group-hover:border-[#F4A900] shadow-sm">
                          <Icon className="w-5 h-5" strokeWidth={2} />
                        </span>
                        <h3 className="font-body font-bold text-[15px] sm:text-base text-[#0A0A0A] leading-snug mt-0.5">
                          {cap.title}
                        </h3>
                        <p className="font-body text-[11.5px] leading-[1.48] text-[#4B4B48]">
                          {cap.description}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1.5 self-start px-3 py-1.5 rounded-full bg-gradient-to-r from-[#FDF0C7] to-[#F7D77E] border border-[#F2C879] font-body text-[10.5px] leading-tight font-bold text-[#0A0A0A] transition-all duration-300 group-hover:from-[#F4A900] group-hover:to-[#E8B94F] group-hover:border-[#D99500] group-hover:shadow-sm">
                        <span>{cap.footer}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>

                    {/* Right Studio Visual Frame */}
                    <div className="w-[108px] sm:w-[122px] shrink-0 rounded-xl overflow-hidden bg-[#FAF6EC] border border-[#EFEAE0]">
                      <img
                        src={media.image}
                        alt={cap.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6-Step Workflow Diagram — exact horizontal pipeline matching reference design */}
      <section
        id="commerce-flow"
        className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAF8F2] via-[#FFFFFF] to-[#FAF3E1] border-b border-[#E6E2D8] py-14 sm:py-20"
      >
        {/* Soft Champagne Gold corner waves */}
        <svg
          viewBox="0 0 1440 620"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-50"
          fill="none"
          aria-hidden="true"
        >
          <path d="M-40 480 C 120 430, 240 560, 360 640 L -40 640 Z" fill="#F2C879" fillOpacity="0.28" />
          <path d="M1480 450 C 1280 480, 1180 570, 1080 640 L 1480 640 Z" fill="#F4A900" fillOpacity="0.2" />
        </svg>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 flex flex-col gap-10">
          {/* Header with horizontal lines, Times New Roman title & underline */}
          <div className="text-center flex flex-col items-center gap-3">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 sm:w-12 h-px bg-[#D99500]/75" aria-hidden="true" />
              <span className="font-body text-[10.5px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-[#0A0A0A]">
                VEERHA COMMERCE
              </span>
              <span className="w-8 sm:w-12 h-px bg-[#D99500]/75" aria-hidden="true" />
            </div>

            <h2 className="font-serif text-3xl sm:text-[42px] lg:text-[46px] font-bold leading-[1.12] text-[#0A0A0A] tracking-tight">
              From first message to repeat
              <br />
              order.{' '}
              <span className="relative inline-block italic text-[#D99500]">
                Automatically.
                <svg
                  viewBox="0 0 220 14"
                  className="absolute left-0 -bottom-1.5 w-full h-3 text-[#F4A900]"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 10C65 3 155 2 218 6"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeDasharray="10 4"
                    className="animate-dash-flow"
                  />
                </svg>
              </span>
            </h2>

            <p className="font-body text-xs sm:text-sm text-[#4B4B48] max-w-xl mt-1">
              Shoppers ask, buy and come back in the chats they already use, while your team handles
              what matters in the background.
            </p>
          </div>

          {/* Horizontal Pipeline Row + Bottom CRM Bracket */}
          <div className="relative">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 lg:gap-0">
              {/* Left 4-Channel Box */}
              <div className="w-full lg:w-[235px] shrink-0 rounded-2xl bg-[#FDF6E7]/90 border border-[#F2C879]/75 p-4 shadow-sm flex flex-col gap-3">
                <p className="font-body text-xs font-bold text-[#0A0A0A] text-center leading-snug">
                  Inquiries from every
                  <br />
                  channel
                </p>
                <div className="flex flex-col gap-2">
                  {INBOUND_CHANNELS.map((ch, idx) => {
                    const isStoreHighlight = idx === activeStep % INBOUND_CHANNELS.length;
                    return (
                      <div
                        key={ch.name}
                        className={`p-2.5 rounded-xl border flex items-center gap-2.5 transition-all duration-300 cursor-default ${
                          isStoreHighlight
                            ? 'bg-[#FDF4DC] border-[#F4A900] shadow-sm translate-x-0.5'
                            : 'bg-white border-[#E6E2D8] hover:border-[#F4A900] hover:translate-x-0.5'
                        }`}
                      >
                        <ChannelBrandIcon name={ch.name} />
                        <div className="min-w-0">
                          <p className="font-body text-[11.5px] font-bold text-[#0A0A0A] leading-tight">
                            {ch.name}
                          </p>
                          <p className="font-body text-[10px] text-[#4B4B48] truncate">{ch.detail}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Curved Connector Bracket with Animated Signal Pulse -> Step 01 */}
              <svg
                className="hidden lg:block w-8 h-52 shrink-0 text-[#D99500]"
                viewBox="0 0 32 208"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M0 32 C12 32, 12 32, 12 48 V160 C12 176, 12 176, 0 176"
                  stroke="#E8B94F"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  id="channelFeedArrow"
                  d="M12 104 H29"
                  stroke="#D99500"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <path
                  d="M25 99.5L29.5 104L25 108.5"
                  stroke="#D99500"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle r="2.8" fill="#F4A900">
                  <animateMotion dur="1.4s" repeatCount="indefinite">
                    <mpath href="#channelFeedArrow" />
                  </animateMotion>
                </circle>
              </svg>

              {/* 6 Vertical Numbered Pipeline Columns (01 - 06) */}
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5 pt-3">
                {WORKFLOW_STEPS.map((item, idx) => {
                  const isCurrent = idx === activeStep;
                  return (
                    <div
                      key={item.step}
                      onMouseEnter={() => setActiveStep(idx)}
                      className={`group relative rounded-2xl pt-7 pb-5 px-3.5 flex flex-col items-center text-center justify-start gap-2.5 transition-all duration-300 cursor-default ${
                        isCurrent
                          ? 'bg-[#FEF7E3] border-2 border-[#D99500] shadow-[0_18px_38px_-14px_rgba(244,169,0,0.42)] -translate-y-1.5'
                          : 'bg-white border border-[#E6E2D8] shadow-[0_10px_24px_-14px_rgba(10,10,10,0.08)] hover:bg-[#FEFBF2] hover:border-[#F4A900] hover:-translate-y-1.5 hover:shadow-[0_18px_34px_-14px_rgba(244,169,0,0.28)]'
                      }`}
                    >
                      {/* Overlapping Number Badge at Top Center */}
                      <span
                        className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full font-body text-[11px] font-bold transition-all duration-300 ${
                          isCurrent
                            ? 'bg-[#D99500] text-white shadow-md scale-105'
                            : 'bg-[#F7E7BE] text-[#4B4B48] group-hover:bg-[#F4A900] group-hover:text-[#0A0A0A]'
                        }`}
                      >
                        {item.step}
                      </span>

                      <div className="h-14 flex items-center justify-center">
                        <StepIllustration idx={idx} isActive={isCurrent} />
                      </div>

                      <h3 className="font-body text-[13.5px] font-bold text-[#0A0A0A] leading-tight mt-0.5">
                        {item.title}
                      </h3>
                      <p className="font-body text-[11px] leading-[1.45] text-[#4B4B48]">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Connector Lines + Centered CRM Capsule */}
            <div className="relative mt-6 lg:mt-8 flex flex-col items-center">
              <div className="hidden lg:block w-full max-w-[92%] h-6 relative" aria-hidden="true">
                <div className="absolute inset-x-0 top-0 h-5 border-b border-l border-r border-[#D99500]/55 rounded-b-2xl" />
              </div>
              <div className="relative z-10 lg:-mt-3 inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#FDF4DC] border border-[#F2C879] shadow-sm font-body text-xs text-[#0A0A0A] transition-all duration-300 hover:border-[#F4A900] hover:shadow-md hover:-translate-y-0.5">
                <Users className="w-4 h-4 text-[#D99500]" />
                <span className="font-semibold">
                  Every chat, order and customer in{' '}
                  <strong className="font-bold text-[#0A0A0A]">VEERHA CRM</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Online + Offline Integrations */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAF8F2] via-[#FFFFFF] to-[#FAF3E1] border-b border-[#E6E2D8] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-10">
          {/* Header with horizontal lines & Times New Roman two-tone title */}
          <div className="text-center flex flex-col items-center gap-3">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 sm:w-12 h-px bg-[#D99500]/75" aria-hidden="true" />
              <span className="font-body text-[10.5px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-[#0A0A0A]">
                ONLINE + OFFLINE COMMERCE
              </span>
              <span className="w-8 sm:w-12 h-px bg-[#D99500]/75" aria-hidden="true" />
            </div>

            <h2 className="font-serif text-3xl sm:text-[42px] lg:text-[46px] font-bold leading-[1.12] tracking-tight text-[#0A0A0A]">
              Connect your storefront to
              <br />
              <span className="text-[#D99500]">the rest of your business.</span>
            </h2>

            <p className="font-body text-xs sm:text-sm text-[#4B4B48] max-w-xl mt-0.5 leading-relaxed">
              Use VEERHA as the customer engagement and automation layer, connected to your commerce
              systems where integrations are available.
            </p>
          </div>

          {/* 2 Equal-Height Integration Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Card 1: Online & Offline Inventory Sync */}
            <article className="group rounded-2xl bg-white border border-[#E6E2D8] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_14px_34px_-14px_rgba(10,10,10,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F4A900] hover:shadow-[0_24px_48px_-14px_rgba(244,169,0,0.26)]">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-11 h-11 rounded-xl bg-[#FDF4DC] border border-[#F2C879]/80 text-[#D99500] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#F4A900] group-hover:text-[#0A0A0A] group-hover:border-[#F4A900] shadow-sm">
                    <Layers className="w-5 h-5" strokeWidth={2} />
                  </span>
                  <h3 className="font-serif text-xl sm:text-[22px] font-bold text-[#0A0A0A] leading-snug">
                    Online &amp; Offline Inventory Sync
                  </h3>
                </div>

                <p className="font-body text-xs sm:text-[13px] leading-relaxed text-[#4B4B48]">
                  For omnichannel retailers, connect supported ecommerce, POS and inventory systems
                  to keep product availability aligned across online and physical stores.
                </p>

                <ul className="flex flex-col gap-2.5 pt-1">
                  {[
                    'Online store and POS stock visibility',
                    'Product catalogue and SKU data',
                    'Store pickup or location-specific workflows',
                    'Inventory-aware conversations',
                  ].map((item) => (
                    <li
                      key={item}
                      className="group/item flex items-start gap-2.5 font-body text-xs sm:text-[12.5px] font-medium text-[#0A0A0A] transition-transform duration-200 hover:translate-x-1"
                    >
                      <Check
                        className="w-4 h-4 text-[#D99500] shrink-0 mt-0.5 transition-transform duration-200 group-hover/item:scale-110"
                        strokeWidth={2.6}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-[#FDF6E7] border border-[#F2C879]/75 px-4 py-3.5 flex items-start gap-3 transition-colors duration-300 group-hover:bg-[#FDF2D6] group-hover:border-[#F4A900]/75">
                <Info className="w-5 h-5 text-[#D99500] shrink-0 mt-0.5" strokeWidth={1.9} />
                <p className="font-body text-[11px] sm:text-[11.5px] leading-relaxed text-[#4B4B48]">
                  <strong className="font-bold text-[#D99500]">Important:</strong> VEERHA does not
                  automatically replace an inventory management or POS system. Sync behaviour
                  depends on connected platforms, APIs and the agreed integration scope.
                </p>
              </div>
            </article>

            {/* Card 2: Store, Marketing & Support Integrations */}
            <article className="group rounded-2xl bg-white border border-[#E6E2D8] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_14px_34px_-14px_rgba(10,10,10,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F4A900] hover:shadow-[0_24px_48px_-14px_rgba(244,169,0,0.26)]">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-11 h-11 rounded-xl bg-[#FDF4DC] border border-[#F2C879]/80 text-[#D99500] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-[#F4A900] group-hover:text-[#0A0A0A] group-hover:border-[#F4A900] shadow-sm">
                    <Plug className="w-5 h-5" strokeWidth={2} />
                  </span>
                  <h3 className="font-serif text-xl sm:text-[22px] font-bold text-[#0A0A0A] leading-snug">
                    Store, Marketing &amp; Support Integrations
                  </h3>
                </div>

                <p className="font-body text-xs sm:text-[13px] leading-relaxed text-[#4B4B48]">
                  Connect your ecommerce platform and selected business tools so customer
                  conversations can use relevant order, product and campaign context.
                </p>

                <ul className="flex flex-col gap-2.5 pt-1">
                  {[
                    'Ecommerce platform and product catalogue',
                    'WhatsApp Business and approved messaging templates',
                    'Meta lead capture, website forms and landing pages',
                    'Payment, order status and delivery data',
                    'Email campaigns, review tools and support workflows',
                  ].map((item) => (
                    <li
                      key={item}
                      className="group/item flex items-start gap-2.5 font-body text-xs sm:text-[12.5px] font-medium text-[#0A0A0A] transition-transform duration-200 hover:translate-x-1"
                    >
                      <Check
                        className="w-4 h-4 text-[#D99500] shrink-0 mt-0.5 transition-transform duration-200 group-hover/item:scale-110"
                        strokeWidth={2.6}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-[#FDF6E7] border border-[#F2C879]/75 px-4 py-3.5 flex items-start gap-3 transition-colors duration-300 group-hover:bg-[#FDF2D6] group-hover:border-[#F4A900]/75">
                <Info className="w-5 h-5 text-[#D99500] shrink-0 mt-0.5" strokeWidth={1.9} />
                <p className="font-body text-[11px] sm:text-[11.5px] leading-relaxed text-[#4B4B48]">
                  Specific platform compatibility, sync frequency, data access and third-party
                  charges should be verified before implementation.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
