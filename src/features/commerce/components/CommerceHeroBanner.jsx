import { useState, useEffect } from 'react';
import {
  ShoppingCart,
  ArrowRight,
  MessageSquare,
  MessageCircle,
  TrendingUp,
  Menu,
  Sparkles,
  Info,
  Package,
  MapPin,
  Bot,
  Check,
} from 'lucide-react';
import commerceHeadphones from '@/assets/commerce-headphones.jpg';
import commercePlantBag from '@/assets/commerce-plant-bag.jpg';

const BANNER_HIGHLIGHTS = [
  { line1: 'AI Product', line2: 'Assistant', Icon: MessageSquare },
  { line1: 'Abandoned', line2: 'Cart Recovery', Icon: ShoppingCart },
  { line1: 'Omnichannel', line2: 'Support', Icon: MessageCircle },
  { line1: 'Higher', line2: 'Conversions', Icon: TrendingUp },
];

const QUICK_AI_PROMPTS = [
  {
    id: 'details',
    label: 'Product details',
    Icon: Info,
    reply: '40h battery, ANC, Bluetooth 5.3 & 1-year warranty.',
  },
  {
    id: 'stock',
    label: 'Check availability',
    Icon: Package,
    reply: 'In stock — same-day dispatch across major cities.',
  },
  {
    id: 'track',
    label: 'Track my order',
    Icon: MapPin,
    reply: 'Order #VR-4821 out for delivery · arrives by 6 PM.',
  },
];

export default function CommerceHeroBanner() {
  const [cartCount, setCartCount] = useState(0);
  const [addedFlash, setAddedFlash] = useState(false);
  const [activePromptIdx, setActivePromptIdx] = useState(0);
  const [promptPinned, setPromptPinned] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(0);

  // Subtle sequential pulse across the 4 value highlights
  useEffect(() => {
    const timer = setInterval(() => {
      setHighlightIdx((prev) => (prev + 1) % BANNER_HIGHLIGHTS.length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  // Auto-showcase VEERHA AI quick replies until the user clicks one
  useEffect(() => {
    if (promptPinned) return undefined;
    const timer = setInterval(() => {
      setActivePromptIdx((prev) => (prev + 1) % QUICK_AI_PROMPTS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [promptPinned]);

  function handleAddToCart() {
    setCartCount((c) => c + 1);
    setAddedFlash(true);
    setTimeout(() => setAddedFlash(false), 1600);
  }

  function handleSelectPrompt(idx) {
    setPromptPinned(true);
    setActivePromptIdx(idx);
  }

  const activePrompt = QUICK_AI_PROMPTS[activePromptIdx] || QUICK_AI_PROMPTS[0];

  return (
    <section
      id="commerce-hero"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#FFFDFB] via-[#FFFFFF] to-[#F6F3FF] border-b border-[#EEEAFF] py-8 sm:py-10 lg:py-12"
    >
      {/* Animated Floating Soft Lavender & Deep Purple Ambient Glows */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="animate-ai-float absolute -top-24 left-1/3 w-[380px] h-[380px] rounded-full bg-[#4B2A92]/10 blur-3xl" />
        <div className="animate-ai-float-slow absolute -bottom-16 right-10 w-[340px] h-[340px] rounded-full bg-[#EEEAFF]/80 blur-3xl" />
      </div>

      {/* Flowing Soft Lavender & Deep Purple Backdrop Waves */}
      <svg
        viewBox="0 0 1440 560"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="commerceRibbon" x1="58%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EEEAFF" stopOpacity="0.2" />
            <stop offset="55%" stopColor="#D7CDF8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#4B2A92" stopOpacity="0.24" />
          </linearGradient>
        </defs>
        <path
          d="M1160 -20 C 1220 130, 1080 260, 1020 390 C 980 480, 1020 550, 1060 580 L 1460 580 L 1460 -20 Z"
          fill="url(#commerceRibbon)"
        />
        <path
          d="M840 560 C 960 440, 1180 430, 1460 320 L 1460 560 Z"
          fill="#4B2A92"
          fillOpacity="0.08"
        />
      </svg>

      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        {/* Left Copy Column — Times New Roman Headings + Poppins Body */}
        <div className="lg:col-span-6 flex flex-col items-start text-left animate-scene-enter">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#EEEAFF] border border-[#DDD6F8] shadow-sm font-body text-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4B2A92] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#32136F]" />
            </span>
            <ShoppingCart className="w-3.5 h-3.5 text-[#4B2A92]" />
            <span className="font-bold text-[#211A31]">VEERHA Commerce</span>
            <span className="text-[#C7BFE3]">|</span>
            <span className="font-medium text-[#746D7E]">AI for E-commerce</span>
          </div>

          <h1 className="mt-4 font-serif text-3xl sm:text-[42px] lg:text-[48px] leading-[1.08] tracking-tight font-bold text-[#211A31]">
            More conversations,
            <br />
            less manual work.
            <br />
            <span className="relative inline-block italic text-[#32136F]">
              More conversions.
              <svg
                viewBox="0 0 280 14"
                className="absolute left-0 -bottom-1.5 w-full h-3 text-[#4B2A92]"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 10.5C85 3 195 2 278 6"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="animate-dash-flow"
                  strokeDasharray="10 4"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-5 font-body text-xs sm:text-[14.5px] leading-[1.65] text-[#746D7E] max-w-[490px]">
            Your AI sales employee for online and omnichannel commerce. Answer product
            questions, recover abandoned carts, support customers on WhatsApp and
            coordinate customer journeys — while your team stays in control.
          </p>

          {/* Primary + Secondary CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <a
              href="#commerce-demo"
              className="group hover-pill inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#32136F] hover:bg-[#4B2A92] text-white font-body text-xs sm:text-[13px] font-bold shadow-[0_12px_26px_-8px_rgba(50,19,111,0.48)]"
            >
              <span>See VEERHA for your store</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href="#commerce-flow"
              className="hover-pill inline-flex items-center justify-center px-6 py-3 rounded-full bg-white hover:bg-[#F6F3FF] border border-[#32136F] text-[#32136F] font-body text-xs sm:text-[13px] font-bold shadow-sm"
            >
              Explore features
            </a>
          </div>

          {/* Bottom 4 Value Highlights with Gentle Active Glow Cycle */}
          <div className="mt-7 pt-1 grid grid-cols-2 sm:grid-cols-4 gap-y-4 sm:gap-y-0 sm:divide-x divide-[#EEEAFF] w-full max-w-[530px]">
            {BANNER_HIGHLIGHTS.map(({ line1, line2, Icon }, idx) => {
              const isLit = idx === highlightIdx;
              return (
                <div
                  key={line1}
                  onMouseEnter={() => setHighlightIdx(idx)}
                  className={`flex items-center gap-2 transition-transform duration-300 ${
                    idx === 0 ? 'sm:pr-3' : 'sm:px-3'
                  } ${idx === 3 ? 'sm:pr-0' : ''} ${isLit ? '-translate-y-0.5' : ''}`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isLit
                        ? 'bg-[#32136F] text-white shadow-[0_6px_14px_-4px_rgba(50,19,111,0.55)] scale-105'
                        : 'bg-[#EEEAFF] text-[#4B2A92]'
                    }`}
                  >
                    <Icon className="w-4 h-4" strokeWidth={2.1} />
                  </span>
                  <div className="font-body text-[11px] font-bold leading-tight text-[#211A31]">
                    <span className="block">{line1}</span>
                    <span className="block">{line2}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Interactive Animated Storefront + VEERHA AI Mockup Scene */}
        <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end py-4">
          <div className="relative w-full max-w-[510px] min-h-[380px] sm:min-h-[420px] flex items-center justify-center">
            {/* Soft lavender breathing aura behind phone & props */}
            <div
              className="animate-ai-float-slow pointer-events-none absolute left-8 sm:left-12 top-6 w-[290px] sm:w-[340px] h-[320px] sm:h-[360px] rounded-[46%_54%_60%_40%/45%_55%_45%_55%] bg-[#EEEAFF]/80"
              aria-hidden="true"
            />

            {/* Floating Live Recovery Pill (Top-Left Orbiting Signal) */}
            <div className="animate-ai-float pointer-events-none hidden sm:flex items-center gap-2 absolute top-4 left-2 z-30 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-[#DDD6F8] shadow-[0_10px_24px_-8px_rgba(33,26,49,0.16)]">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="font-body text-[11px] font-bold text-[#211A31]">
                Cart recovered · ₹2,499
              </span>
            </div>

            {/* Plant + Purple Shopping Bag Studio Prop (subtle gentle float) */}
            <div className="pointer-events-none absolute left-0 sm:left-2 bottom-5 sm:bottom-6 z-10 w-36 sm:w-44 lg:w-48 select-none">
              <img
                src={commercePlantBag}
                alt="Boutique store plant and purple shopping bag"
                className="w-full h-auto object-contain mix-blend-multiply"
                style={{
                  maskImage: 'radial-gradient(closest-side, black 78%, transparent 100%)',
                  WebkitMaskImage:
                    'radial-gradient(closest-side, black 78%, transparent 100%)',
                }}
              />
            </div>

            {/* Tilted Dark Plum Mobile Storefront with Smooth Levitation */}
            <div className="animate-gif-float relative z-20 -ml-6 sm:-ml-4 -rotate-[2.5deg] hover:rotate-0 transition-transform duration-500 w-[220px] sm:w-[244px] rounded-[36px] border-[7px] border-[#211A31] bg-white shadow-[0_28px_60px_-14px_rgba(33,26,49,0.3)] p-3.5 pb-4">
              {/* Dynamic Island */}
              <div className="w-16 h-3 rounded-full bg-[#211A31] mx-auto mb-2.5" aria-hidden="true" />

              {/* Store Header */}
              <div className="flex items-center justify-between text-[#211A31] mb-2.5">
                <Menu className="w-4 h-4 text-[#211A31]" />
                <span className="font-body text-xs sm:text-[13px] font-bold">
                  Your Store
                </span>
                <div className="relative">
                  <ShoppingCart className="w-4 h-4 text-[#211A31]" />
                  {cartCount > 0 && (
                    <span className="animate-msg-pop absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-[#32136F] text-white font-body text-[9px] font-bold flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </div>
              </div>

              {/* Studio Product Card */}
              <div className="rounded-2xl overflow-hidden bg-[#F6F3FF] aspect-square mb-2.5 shadow-inner group">
                <img
                  src={commerceHeadphones}
                  alt="Wireless Headphones"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <p className="font-body text-xs sm:text-[13px] font-bold text-[#211A31] leading-tight">
                Wireless Headphones
              </p>
              <p className="font-body text-sm font-bold text-[#211A31] mt-0.5 tabular-nums">
                ₹2,499
              </p>

              <button
                type="button"
                onClick={handleAddToCart}
                className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-full bg-[#32136F] hover:bg-[#4B2A92] text-white font-body text-xs font-bold shadow-sm transition-all duration-200 active:scale-[0.97]"
              >
                {addedFlash ? (
                  <>
                    <Check className="w-3.5 h-3.5" strokeWidth={2.6} />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>

            {/* Animated Signal Pulses connecting Storefront -> VEERHA AI */}
            <svg
              className="pointer-events-none hidden sm:block absolute left-[52%] top-[44%] w-16 h-16 z-[25] text-[#4B2A92]"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <path
                id="commerceSignalPath"
                d="M4 22 C 26 8, 40 38, 60 28"
                stroke="#4B2A92"
                strokeOpacity="0.55"
                strokeWidth="1.6"
                strokeDasharray="4 4"
                className="animate-dash-flow"
              />
              <circle r="3" fill="#211A31">
                <animateMotion dur="1.6s" repeatCount="indefinite">
                  <mpath href="#commerceSignalPath" />
                </animateMotion>
              </circle>
              <circle r="3" fill="#4B2A92">
                <animateMotion dur="1.6s" begin="0.8s" repeatCount="indefinite">
                  <mpath href="#commerceSignalPath" />
                </animateMotion>
              </circle>
            </svg>

            {/* Overlapping Floating VEERHA AI Assistant Widget with Auto-Cycling Replies */}
            <div
              onMouseEnter={() => setPromptPinned(true)}
              onMouseLeave={() => setPromptPinned(false)}
              className="relative z-30 -ml-8 sm:-ml-10 mt-14 sm:mt-16 w-[200px] sm:w-[228px]"
            >
              {/* Top Pill Header Tab */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-t-2xl rounded-br-2xl bg-white/95 backdrop-blur-sm border border-[#DDD6F8] shadow-sm mb-[-8px] relative z-10 ml-1">
                <span className="w-6 h-6 rounded-full bg-[#32136F] text-white flex items-center justify-center shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                </span>
                <span className="font-body text-[11px] font-bold text-[#211A31]">
                  VEERHA AI
                </span>
                <span className="font-body text-[9.5px] font-semibold text-[#4B2A92]">
                  · Live
                </span>
              </div>

              {/* Assistant Card Body */}
              <div className="relative rounded-2xl bg-white/95 backdrop-blur-md border border-[#EEEAFF] shadow-[0_22px_48px_-12px_rgba(33,26,49,0.18)] p-3.5 pt-5">
                <p className="font-body text-[11.5px] font-medium leading-snug text-[#211A31]">
                  Want to know more about this product?
                </p>

                <div className="mt-2.5 flex flex-col gap-1.5">
                  {QUICK_AI_PROMPTS.map(({ id, label, Icon }, idx) => {
                    const isSelected = activePromptIdx === idx;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleSelectPrompt(idx)}
                        className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-full border font-body text-[11px] font-medium text-left transition-all duration-200 ${
                          isSelected
                            ? 'bg-[#EEEAFF] border-[#4B2A92] text-[#211A31] font-semibold shadow-sm translate-x-0.5'
                            : 'bg-white border-[#DDD6F8] text-[#211A31] hover:border-[#4B2A92] hover:bg-[#F6F3FF]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 text-[#4B2A92] shrink-0" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>

                <div
                  key={activePrompt.id}
                  className="animate-msg-pop mt-2 px-2.5 py-1.5 rounded-xl bg-[#F6F3FF] border border-[#DDD6F8] font-body text-[10.5px] leading-snug text-[#211A31]"
                >
                  {activePrompt.reply}
                </div>

                {/* Bottom-Right Floating Deep Purple Robot Icon Badge */}
                <div
                  className="animate-gif-float absolute -bottom-4 -right-3 w-10 h-10 rounded-full bg-[#32136F] text-white border-2 border-white shadow-[0_10px_22px_-4px_rgba(50,19,111,0.55)] flex items-center justify-center"
                  aria-hidden="true"
                >
                  <Bot className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
