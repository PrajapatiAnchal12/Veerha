import { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Crown,
  Layers,
  PhoneCall,
  MessageSquare,
  Gift,
  Users,
  BarChart3,
  Star,
  Share2,
  UserPlus,
  Settings,
  Code2,
  Info,
  Store,
  TrendingUp,
  Tag,
  ShoppingBag,
  ShoppingCart,
  RefreshCw,
  Eye,
  Repeat,
  Sparkles,
} from 'lucide-react';
import { COMMERCE_ADDONS } from '@/features/commerce/data/commerceData';
import { PRICING_DATA_BY_INDUSTRY } from '@/features/landing/data/pricingPlansData';

const WHY_COMMERCE_CARDS = [
  {
    tag: '01 / CONVERSION',
    title: 'Answer before shoppers leave',
    description:
      'Help customers resolve common product, delivery and policy questions while they are still considering a purchase.',
    Icon: ShoppingCart,
  },
  {
    tag: '02 / RECOVERY',
    title: 'Follow up on lost intent',
    description:
      'Build eligible abandoned-cart, enquiry and checkout reminder journeys, subject to platform access and messaging consent.',
    Icon: RefreshCw,
  },
  {
    tag: '03 / CONTEXT',
    title: 'One customer view',
    description:
      'Bring enquiries, campaign responses, customer history and connected order context into a shared workflow.',
    Icon: Eye,
  },
  {
    tag: '04 / RETENTION',
    title: 'Turn one order into a relationship',
    description:
      'Support review requests, product education, replenishment reminders and relevant repeat-purchase campaigns.',
    Icon: Repeat,
  },
  {
    tag: '05 / OMNICHANNEL',
    title: 'Connect digital and physical retail',
    description:
      'For compatible setups, link online and offline inventory and customer workflows instead of managing disconnected experiences.',
    Icon: Store,
  },
  {
    tag: '06 / HUMAN + AI',
    title: 'Automate the routine, escalate the rest',
    description:
      'Let AI handle repeatable questions and routing while your team manages exceptions, complaints and high-value customers.',
    Icon: Sparkles,
  },
];

const COMMERCE_FAQ_CARDS = [
  {
    question: 'Does VEERHA replace my e-commerce platform?',
    answer:
      'No. VEERHA is an AI customer engagement layer that works with your existing platform to manage catalogue, order and customer conversations.',
  },
  {
    question: 'Can VEERHA sync online and offline inventory?',
    answer:
      'That depends on the ecommerce, POS and inventory platform and the integration scope. We should confirm API, sync direction, frequency and conflict rules before providing the final approach.',
  },
  {
    question: 'Can AI answer product, order and returns questions?',
    answer:
      'Yes. It can answer common product, order and service questions based on your catalogue, order status and configured policies, subject to your integrations and permissions.',
  },
  {
    question: 'Are WhatsApp, email and Meta fully supported?',
    answer:
      "Yes, with platform access and setup. We can integrate approved WhatsApp templates, email flows and Meta lead capture, subject to the platform's policies and your use case.",
  },
  {
    question: 'Can VEERHA recover every abandoned cart?',
    answer:
      'No, it cannot be guaranteed. It helps you set up reminder journeys for eligible carts, but recovery depends on customer intent, platform policies and messaging consent.',
  },
  {
    question: 'What is included in onboarding?',
    answer:
      'Onboarding typically includes workspace setup, initial configuration, user setup and a guided walkthrough. The exact scope and timelines will be shared after understanding your requirements.',
  },
];

const ADDON_ICONS = {
  phone: PhoneCall,
  chat: MessageSquare,
  gift: Gift,
  users: Users,
  chart: BarChart3,
  star: Star,
  share: Share2,
  staff: UserPlus,
};

const CAPABILITY_GROUPS = [
  {
    id: 'price',
    label: 'PRICE AND CAPACITY',
    Icon: Tag,
    rows: [
      {
        label: 'Monthly price',
        info: 'Billed monthly or yearly (save 20% on Starter & Growth).',
        isPrice: true,
        values: ['₹2,999', '₹9,999', '₹24,999'],
        yearlyValues: ['₹2,399', '₹7,999', '₹24,999'],
      },
      {
        label: 'One-time setup',
        info: 'Standard store, WhatsApp & catalogue onboarding fee.',
        colSpanNote: '₹5,000 on every plan',
      },
      {
        label: 'Users included',
        info: 'Active team seats included in your base plan.',
        values: ['1', '3', '6'],
      },
      {
        label: 'Products',
        info: 'Total listed SKUs supported in your VEERHA catalogue.',
        values: ['Up to 50', 'Up to 200', 'Unlimited'],
      },
      {
        label: 'AI credits per month',
        info: 'Monthly allowance for AI replies & image studio generation.',
        values: ['1,000', '2,000', '5,000'],
      },
      {
        label: 'Transaction fee on e-commerce orders',
        info: 'Platform fee applied on processed storefront orders.',
        values: ['2%', '1%', '1%'],
      },
    ],
  },
  {
    id: 'store',
    label: 'STORE AND CATALOGUE',
    Icon: ShoppingBag,
    rows: [
      {
        label: 'E-commerce website',
        subLabel: 'Built from templates on your own domain',
        info: 'Custom-domain storefront tier included in your plan.',
        values: ['Basic', 'Advanced', 'Premium'],
      },
      {
        label: 'Mobile app',
        info: 'Manage chats, orders & inventory on iOS and Android.',
        values: [true, true, true],
      },
      {
        label: 'WhatsApp commerce',
        info: 'Share products & collect orders inside WhatsApp.',
        values: [true, true, true],
      },
      {
        label: 'Images per product',
        info: 'Maximum gallery photos supported per catalogue item.',
        values: ['1', '5', 'Unlimited'],
      },
      {
        label: 'Product variants',
        subLabel: 'Sizes, colours and other options',
        info: 'Create multi-option SKU variations with independent stock.',
        values: [false, true, true],
      },
      {
        label: 'AI product image studio',
        subLabel: 'Uses AI credits',
        info: 'Clean backgrounds & enhance product photos automatically.',
        values: [true, true, true],
      },
    ],
  },
  {
    id: 'inventory',
    label: 'INVENTORY, POS AND PAYMENTS',
    Icon: Layers,
    rows: [
      {
        label: 'Stock locations',
        info: 'Number of stores or warehouses tracked simultaneously.',
        values: ['1', '1', '2'],
      },
      {
        label: 'Inventory and POS sync, online and offline',
        info: 'Keep online storefront and counter stock aligned.',
        values: [true, true, true],
      },
      {
        label: 'POS billing and invoicing',
        info: 'Fast in-store billing with automatic receipt generation.',
        values: [true, true, true],
      },
      {
        label: 'QR / barcode stock scanning',
        info: 'Scan barcodes for stock-in, stock-out and transfers.',
        values: [true, true, true],
      },
      {
        label: 'Payment gateway and offline payments',
        subLabel: 'Gateway charges depend on the provider',
        info: 'Accept UPI, cards, netbanking & cash-on-delivery.',
        values: [true, true, true],
      },
    ],
  },
  {
    id: 'marketing',
    label: 'MARKETING AND CUSTOMERS',
    Icon: Users,
    rows: [
      {
        label: 'Marketing contacts',
        subLabel: 'Email and WhatsApp campaigns',
        info: 'Active customer profiles eligible for campaign broadcasts.',
        values: ['3,000', 'Unlimited', 'Unlimited'],
      },
      {
        label: 'Customer lead capture',
        info: 'Auto-capture enquiries from Meta ads, forms & chats.',
        values: [true, true, true],
      },
      {
        label: 'AI abandoned-checkout recovery',
        info: 'Automated reminders bringing incomplete carts back to pay.',
        values: [true, true, true],
      },
      {
        label: 'Customer profiles and order history',
        info: 'Unified timeline of past chats, purchases & preferences.',
        values: [true, true, true],
      },
      {
        label: 'Discount and offer management',
        info: 'Create promo codes, bulk rules & repeat-buyer perks.',
        values: [true, true, true],
      },
    ],
  },
];

const COMMERCE_PLANS = PRICING_DATA_BY_INDUSTRY.commerce.plans;

function formatINR(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function CommercePricingFaq() {
  const [billing, setBilling] = useState('monthly');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [cardsVisible, setCardsVisible] = useState(false);
  const pricingRef = useRef(null);

  useEffect(() => {
    const el = pricingRef.current;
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

  function toggleAddon(name) {
    setSelectedAddons((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  }

  const isYearly = billing === 'yearly';

  return (
    <>
      <section
        ref={pricingRef}
        id="commerce-pricing"
        className="relative w-full overflow-hidden bg-[#F5F1E8] border-b border-[#E6E2D8] py-16 sm:py-20"
      >
        {/* Subtle decorative amber wave matching Home Pricing */}
        <svg
          viewBox="0 0 1440 520"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M-40 310 C 260 220, 480 340, 820 265 C 1120 200, 1280 280, 1480 185 L 1480 520 L -40 520 Z"
            fill="#FDF4DC"
            fillOpacity="0.45"
          />
          <path
            d="M-40 475 C 280 420, 620 515, 980 455 C 1220 415, 1360 475, 1480 430"
            stroke="#F4A900"
            strokeOpacity="0.3"
            strokeWidth="1.4"
          />
        </svg>

        <div className="relative z-10 max-w-6xl w-full mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col items-center text-center gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FDF4DC] border border-[#F2C879] shadow-sm font-body text-[10.5px] sm:text-[11px] font-bold tracking-[0.12em] uppercase text-[#0A0A0A]">
              <Layers className="w-3.5 h-3.5 text-[#D99500]" />
              FLEXIBLE COMMERCE PRICING
            </span>
            <h2 className="font-serif text-3xl sm:text-[42px] font-bold tracking-tight leading-[1.12] text-[#0A0A0A]">
              Choose your core. Add the{' '}
              <span className="italic text-[#D99500]">modules you need.</span>
            </h2>
            <p className="font-body text-xs sm:text-sm text-[#4B4B48] max-w-xl leading-relaxed">
              Start with the VEERHA core platform, then add commerce operations, automation and
              integrations as your business grows.
            </p>

            {/* Monthly / Yearly Toggle matching Home PricingSection */}
            <div className="mt-2 inline-flex items-center gap-1 p-1 rounded-full bg-white border border-[#E6E2D8] shadow-sm">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`px-5 py-1.5 rounded-full font-body text-xs font-bold transition-all duration-200 ${
                  !isYearly
                    ? 'bg-[#0A0A0A] text-[#F4A900] shadow-sm'
                    : 'text-[#4B4B48] hover:text-[#0A0A0A]'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('yearly')}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-body text-xs font-bold transition-all duration-200 ${
                  isYearly
                    ? 'bg-[#0A0A0A] text-[#F4A900] shadow-sm'
                    : 'text-[#4B4B48] hover:text-[#0A0A0A]'
                }`}
              >
                <span>Yearly</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-colors ${
                    isYearly
                      ? 'bg-[#F4A900] text-[#0A0A0A]'
                      : 'bg-[#FDF4DC] text-[#0A0A0A]'
                  }`}
                >
                  save 20%
                </span>
              </button>
            </div>
          </div>

          {/* 3 Pricing Tiers — Exact Home Page E-commerce Packages & Card UI */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch max-w-5xl mx-auto w-full pt-2">
            {COMMERCE_PLANS.map((plan, index) => {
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
                  key={id}
                  style={{ transitionDelay: `${index * 140}ms` }}
                  className={`transition-all duration-700 ease-out ${
                    cardsVisible
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-6 scale-[0.97]'
                  }`}
                >
                  <article
                    className={`group relative h-full rounded-[22px] p-5 sm:p-6 flex flex-col transition-all duration-200 hover:-translate-y-1.5 bg-white text-[#0A0A0A] ${
                      popular
                        ? 'border-2 border-[#0A0A0A] ring-2 ring-[#F4A900]/65 shadow-[0_24px_48px_-12px_rgba(10,10,10,0.18)]'
                        : 'border border-[#E6E2D8] shadow-[0_14px_34px_-12px_rgba(10,10,10,0.08)] hover:border-[#E8B94F] hover:shadow-[0_22px_44px_-12px_rgba(244,169,0,0.2)]'
                    }`}
                  >
                    {/* Floating Popular Crown Badge */}
                    {badge && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F4A900] border border-[#0A0A0A]/20 text-[#0A0A0A] font-body text-[9.5px] font-bold tracking-[0.08em] uppercase shadow-md whitespace-nowrap">
                          <Crown className="w-3 h-3 text-[#0A0A0A] fill-[#0A0A0A]" />
                          {badge}
                        </span>
                      </div>
                    )}

                    <div className="relative z-10 flex flex-col flex-1">
                      <span className="font-body text-[10px] font-bold tracking-[0.09em] uppercase text-[#D99500]">
                        {eyebrow}
                      </span>
                      <h3 className="mt-1 font-display text-[19px] font-bold tracking-tight leading-snug text-[#0A0A0A]">
                        {name}
                      </h3>
                      <p className="mt-1.5 font-body text-[11.5px] leading-relaxed min-h-[34px] text-[#4B4B48]">
                        {desc}
                      </p>

                      {/* Price + Meta */}
                      <div className="mt-4">
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-display text-[30px] sm:text-[32px] font-extrabold tracking-tight tabular-nums leading-none text-[#0A0A0A]">
                            {computedPrice}
                          </span>
                          {activeAmount != null && (
                            <span className="font-body text-xs font-medium text-[#4B4B48]">
                              {periodLabel}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 font-body text-[10.5px] font-medium text-[#4B4B48]">
                          {meta}
                        </p>
                        {(yearlyNote || subMeta) && (
                          <p className="mt-1.5 font-body text-[10.5px] text-[#6B6B66]">
                            {yearlyNote || subMeta}
                          </p>
                        )}
                      </div>

                      {/* Warm Amber CTA Button */}
                      <div className="mt-4">
                        <a
                          href="/#contact"
                          className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full font-body text-xs font-bold bg-[#F4A900] text-[#0A0A0A] shadow-[0_8px_18px_-6px_rgba(244,169,0,0.45)] transition-all duration-200 hover:bg-[#E8B94F] hover:scale-[1.02]"
                        >
                          <span>{cta}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      </div>

                      {/* Divider */}
                      <div className="my-4 h-px w-full bg-[#ECE8DE]" />

                      {/* Feature Checklist */}
                      <ul className="flex flex-col gap-2">
                        {features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 font-body text-[11.5px] leading-snug text-[#0A0A0A]"
                          >
                            <Check
                              className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#F4A900]"
                              strokeWidth={2.8}
                            />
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

          {/* Optional Add-ons — Exact Reference Layout & Interactive Module Picker */}
          <div className="pt-4 flex flex-col gap-6">
            {/* Top Split Header with Puzzle Visual & Selected Modules Counter */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
              <div className="flex flex-col items-start text-left">
                <div className="inline-flex items-center gap-3">
                  <span className="w-8 sm:w-10 h-px bg-[#D99500]/75" aria-hidden="true" />
                  <span className="font-body text-[10.5px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-[#0A0A0A]">
                    PICK MODULES INDIVIDUALLY
                  </span>
                  <span className="w-8 sm:w-10 h-px bg-[#D99500]/75" aria-hidden="true" />
                </div>

                <h3 className="mt-2 font-serif text-3xl sm:text-[40px] font-bold tracking-tight leading-[1.1] text-[#0A0A0A]">
                  Optional <span className="text-[#D99500]">Add-ons</span>
                </h3>
                <p className="mt-1.5 font-body text-xs sm:text-[13.5px] text-[#4B4B48]">
                  Extend your VEERHA plan with the modules your business needs.
                </p>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-5">
                {/* Animated Warm Amber Puzzle Graphic */}
                <svg
                  viewBox="0 0 110 74"
                  className="hidden sm:block w-24 h-16 shrink-0"
                  fill="none"
                  aria-hidden="true"
                >
                  <ellipse cx="52" cy="40" rx="46" ry="28" fill="#FDF4DC" />
                  {/* Left & bottom ivory puzzle base pieces */}
                  <rect x="20" y="18" width="24" height="22" rx="4" fill="#FFFFFF" stroke="#E6E2D8" strokeWidth="1.5" />
                  <rect x="20" y="40" width="24" height="22" rx="4" fill="#FFFFFF" stroke="#E6E2D8" strokeWidth="1.5" />
                  <rect x="44" y="40" width="24" height="22" rx="4" fill="#FAF6EC" stroke="#E6E2D8" strokeWidth="1.5" />
                  {/* Floating Golden Amber puzzle piece snapping in */}
                  <g className="animate-gif-float">
                    <rect x="47" y="12" width="24" height="23" rx="4.5" fill="#F4A900" stroke="#D99500" strokeWidth="1.5" />
                    <circle cx="59" cy="36" r="4" fill="#F4A900" />
                    <path d="M77 11L83 6M80 18H87M74 7V2" stroke="#D99500" strokeWidth="2" strokeLinecap="round" />
                  </g>
                </svg>

                {/* Modules Selected Counter Pill */}
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-[#E6E2D8] shadow-sm font-body text-xs font-bold text-[#0A0A0A]">
                  <Layers className="w-4 h-4 text-[#D99500]" />
                  <span>
                    {selectedAddons.length}{' '}
                    {selectedAddons.length === 1 ? 'module' : 'modules'} selected
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Module Table */}
            <div className="rounded-2xl bg-white border border-[#E6E2D8] shadow-[0_14px_34px_-14px_rgba(10,10,10,0.08)] overflow-hidden">
              {/* Desktop Column Headings */}
              <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-3 bg-[#FDF6E7] border-b border-[#E6E2D8] font-body text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#0A0A0A]">
                <div className="col-span-4">MODULE</div>
                <div className="col-span-4">WHAT IT ADDS</div>
                <div className="col-span-2">PRICE</div>
                <div className="col-span-2 text-right pr-2">TYPE</div>
              </div>

              <div className="divide-y divide-[#F0ECE1]">
                {COMMERCE_ADDONS.map((addon) => {
                  const isAdded = selectedAddons.includes(addon.name);
                  const RowIcon = ADDON_ICONS[addon.iconKey] || Layers;
                  const isComingSoon = addon.priceAmount === 'Coming soon';

                  let btnStyle =
                    'bg-gradient-to-r from-[#F4A900] to-[#D99500] text-white border-[#D99500] hover:shadow-[0_6px_16px_-4px_rgba(244,169,0,0.55)]';
                  if (isAdded) {
                    btnStyle = 'bg-[#0A0A0A] text-[#F4A900] border-[#0A0A0A] shadow-sm';
                  } else if (addon.ctaVariant === 'usage') {
                    btnStyle =
                      'bg-[#FDF4DC] text-[#0A0A0A] border-[#F2C879] hover:border-[#F4A900] hover:bg-[#FAEBC4]';
                  } else if (addon.ctaVariant === 'outline') {
                    btnStyle =
                      'bg-white text-[#D99500] border-[#D99500] hover:bg-[#FDF4DC]';
                  }

                  return (
                    <div
                      key={addon.name}
                      className={`group px-5 sm:px-6 py-3.5 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 items-start lg:items-center transition-colors duration-200 ${
                        isAdded ? 'bg-[#FEF9EC]' : 'hover:bg-[#FAF8F2]'
                      }`}
                    >
                      {/* Module Icon + Name */}
                      <div className="lg:col-span-4 flex items-center gap-3">
                        <span
                          className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                            isAdded
                              ? 'bg-[#F4A900] border-[#D99500] text-[#0A0A0A]'
                              : 'bg-[#FDF4DC] border-[#F2C879]/80 text-[#D99500]'
                          }`}
                        >
                          <RowIcon className="w-4 h-4" strokeWidth={2} />
                        </span>
                        <p className="font-body text-xs sm:text-[13px] font-bold text-[#0A0A0A]">
                          {addon.name}
                        </p>
                      </div>

                      {/* What it adds */}
                      <div className="lg:col-span-4">
                        <p className="font-body text-xs text-[#4B4B48] leading-snug">
                          {addon.description}
                        </p>
                      </div>

                      {/* Price */}
                      <div className="lg:col-span-2 font-body text-xs sm:text-[13px]">
                        {isComingSoon ? (
                          <span className="text-[#4B4B48] font-medium">{addon.priceAmount}</span>
                        ) : (
                          <span>
                            <strong className="font-bold text-[#0A0A0A] tabular-nums">
                              {addon.priceAmount}
                            </strong>{' '}
                            <span className="text-[#4B4B48] text-[11.5px]">{addon.priceUnit}</span>
                          </span>
                        )}
                      </div>

                      {/* Interactive Action Pill */}
                      <div className="lg:col-span-2 flex lg:justify-end">
                        <button
                          type="button"
                          onClick={() => toggleAddon(addon.name)}
                          className={`min-w-[104px] px-4 py-1.5 rounded-full font-body text-[11.5px] font-bold border transition-all duration-200 inline-flex items-center justify-center gap-1 ${btnStyle}`}
                        >
                          {isAdded && <Check className="w-3.5 h-3.5" strokeWidth={2.6} />}
                          <span>{isAdded ? 'Added' : addon.ctaLabel}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2 Setup Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="group rounded-2xl bg-[#FDF6E7] border border-[#F2C879]/75 px-5 py-4 flex items-center gap-4 transition-all duration-200 hover:border-[#F4A900] hover:shadow-md">
                <span className="w-11 h-11 rounded-xl bg-white/85 border border-[#F2C879]/60 text-[#D99500] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:rotate-45">
                  <Settings className="w-5 h-5" strokeWidth={1.9} />
                </span>
                <span className="w-px h-10 bg-[#E6D9B8] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-body text-xs sm:text-[13px] font-bold text-[#0A0A0A]">
                    One-time setup &amp; onboarding
                  </p>
                  <p className="font-body text-[11px] sm:text-[11.5px] text-[#4B4B48] leading-snug mt-0.5">
                    ₹1,000 one-time setup includes workspace setup, guided configuration and basic
                    rollout support.
                  </p>
                </div>
              </div>

              <div className="group rounded-2xl bg-[#FDF6E7] border border-[#F2C879]/75 px-5 py-4 flex items-center gap-4 transition-all duration-200 hover:border-[#F4A900] hover:shadow-md">
                <span className="w-11 h-11 rounded-xl bg-white/85 border border-[#F2C879]/60 text-[#D99500] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <Code2 className="w-5 h-5" strokeWidth={1.9} />
                </span>
                <span className="w-px h-10 bg-[#E6D9B8] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-body text-xs sm:text-[13px] font-bold text-[#0A0A0A]">
                    Custom integration setup
                  </p>
                  <p className="font-body text-[11px] sm:text-[11.5px] text-[#4B4B48] leading-snug mt-0.5">
                    Connect your existing platforms (POS, inventory, ERP, etc.) with VEERHA.
                    Integration scope, effort and timelines will be shared after requirement review.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Billing Disclaimer Note */}
            <div className="flex items-start gap-2.5 px-1">
              <Info className="w-4 h-4 text-[#D99500] shrink-0 mt-0.5" strokeWidth={2} />
              <p className="font-body text-[11px] sm:text-xs text-[#4B4B48] leading-relaxed">
                WhatsApp message charges are billed as per Meta&apos;s pricing. Additional fees may
                apply for third-party platforms (e.g., Shiprocket). Final pricing, access and
                configurations may vary based on the selected modules and integration scope.
              </p>
            </div>
          </div>

          {/* Compare Every Capability — Full Feature Breakdown Matrix */}
          <div className="pt-6 flex flex-col gap-6">
            {/* Centered Header */}
            <div className="flex flex-col items-center text-center gap-2.5">
              <div className="inline-flex items-center gap-3">
                <span className="w-8 sm:w-12 h-px bg-[#D99500]/75" aria-hidden="true" />
                <span className="font-body text-[10.5px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-[#0A0A0A]">
                  FEATURE BREAKDOWN
                </span>
                <span className="w-8 sm:w-12 h-px bg-[#D99500]/75" aria-hidden="true" />
              </div>

              <h3 className="font-serif text-3xl sm:text-[42px] font-bold tracking-tight leading-[1.12] text-[#0A0A0A]">
                Compare every <span className="text-[#D99500]">capability.</span>
              </h3>

              <p className="font-body text-xs sm:text-[13.5px] text-[#4B4B48]">
                Everything in each commerce plan, side by side. Add-ons are priced separately above.
              </p>
            </div>

            {/* Matrix Card */}
            <div className="relative pt-4">
              <div className="rounded-2xl bg-white border border-[#E6E2D8] shadow-[0_14px_34px_-14px_rgba(10,10,10,0.08)] overflow-x-auto lg:overflow-visible">
                <table className="w-full min-w-[740px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E6E2D8]">
                      <th className="w-[40%] py-5 px-6 font-body text-sm sm:text-base font-bold text-[#0A0A0A] align-middle">
                        Capability
                      </th>
                      <th className="w-[20%] py-4 px-4 align-middle">
                        <div className="flex items-center justify-center gap-2.5">
                          <span className="w-8 h-8 rounded-lg bg-[#FDF4DC] border border-[#F2C879]/80 text-[#D99500] flex items-center justify-center shrink-0">
                            <Store className="w-4 h-4" />
                          </span>
                          <div className="text-left">
                            <p className="font-body text-sm font-bold text-[#0A0A0A] leading-tight">
                              Starter
                            </p>
                            <p className="font-body text-[10.5px] font-normal text-[#4B4B48]">
                              For new businesses
                            </p>
                          </div>
                        </div>
                      </th>
                      <th className="relative w-[20%] pt-6 pb-4 lg:py-4 px-4 align-middle bg-[#FEF6E0]/75 border-x border-t-2 border-[#D99500]/75">
                        <span className="absolute top-0.5 lg:-top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full bg-[#D99500] text-white font-body text-[10px] font-bold whitespace-nowrap shadow-sm">
                          Most Popular
                        </span>
                        <div className="flex items-center justify-center gap-2.5">
                          <span className="w-8 h-8 rounded-lg bg-[#FDF4DC] border border-[#F4A900] text-[#D99500] flex items-center justify-center shrink-0 shadow-sm">
                            <TrendingUp className="w-4 h-4" />
                          </span>
                          <div className="text-left">
                            <p className="font-body text-sm font-bold text-[#0A0A0A] leading-tight">
                              Growth
                            </p>
                            <p className="font-body text-[10.5px] font-normal text-[#4B4B48]">
                              For growing brands
                            </p>
                          </div>
                        </div>
                      </th>
                      <th className="w-[20%] py-4 px-4 align-middle">
                        <div className="flex items-center justify-center gap-2.5">
                          <span className="w-8 h-8 rounded-lg bg-[#FDF4DC] border border-[#F2C879]/80 text-[#D99500] flex items-center justify-center shrink-0">
                            <Layers className="w-4 h-4" />
                          </span>
                          <div className="text-left">
                            <p className="font-body text-sm font-bold text-[#0A0A0A] leading-tight">
                              Business
                            </p>
                            <p className="font-body text-[10.5px] font-normal text-[#4B4B48]">
                              For high-volume brands
                            </p>
                          </div>
                        </div>
                      </th>
                    </tr>
                  </thead>

                  <tbody className="font-body text-xs">
                    {CAPABILITY_GROUPS.map((group) => {
                      const GroupIcon = group.Icon;
                      return [
                        <tr
                          key={`group-${group.id}`}
                          className="bg-[#FDF2D6]/90 border-y border-[#EEDBB0]"
                        >
                          <td colSpan={4} className="py-2.5 px-6">
                            <div className="inline-flex items-center gap-2 font-body text-[10.5px] font-bold tracking-[0.09em] uppercase text-[#0A0A0A]">
                              <GroupIcon className="w-3.5 h-3.5 text-[#D99500]" />
                              <span>{group.label}</span>
                            </div>
                          </td>
                        </tr>,
                        ...group.rows.map((row) => {
                          const displayValues =
                            row.isPrice && isYearly && row.yearlyValues
                              ? row.yearlyValues
                              : row.values;

                          return (
                            <tr
                              key={`${group.id}-${row.label}`}
                              className="group/row border-b border-[#F0ECE1] last:border-b-0 hover:bg-[#FAF8F2]/80 transition-colors"
                            >
                              <td className="py-2.5 px-6">
                                <div className="flex items-center justify-between gap-3">
                                  <div>
                                    <p className="font-body text-xs font-semibold text-[#0A0A0A]">
                                      {row.label}
                                    </p>
                                    {row.subLabel && (
                                      <p className="font-body text-[10.5px] text-[#6B6B66]">
                                        {row.subLabel}
                                      </p>
                                    )}
                                  </div>
                                  <span
                                    title={row.info}
                                    className="group/tip relative inline-flex items-center justify-center shrink-0 cursor-help"
                                  >
                                    <Info className="w-3.5 h-3.5 text-[#A39B8B] group-hover/tip:text-[#D99500] transition-colors" />
                                    <span className="pointer-events-none hidden group-hover/tip:block absolute right-6 top-1/2 -translate-y-1/2 z-30 w-52 px-2.5 py-1.5 rounded-lg bg-[#0A0A0A] text-[#FAF8F2] font-body text-[10px] leading-snug shadow-lg">
                                      {row.info}
                                    </span>
                                  </span>
                                </div>
                              </td>

                              {row.colSpanNote ? (
                                <td
                                  colSpan={3}
                                  className="py-2.5 px-4 text-center font-body text-xs font-medium text-[#0A0A0A] bg-gradient-to-r from-transparent via-[#FEF6E0]/75 to-transparent"
                                >
                                  {row.colSpanNote}
                                </td>
                              ) : (
                                displayValues.map((val, colIdx) => {
                                  const isGrowthCol = colIdx === 1;
                                  let cellContent = val;

                                  if (val === true) {
                                    cellContent = (
                                      <Check
                                        className="w-4 h-4 text-[#2F855A] mx-auto"
                                        strokeWidth={2.8}
                                      />
                                    );
                                  } else if (val === false) {
                                    cellContent = (
                                      <span className="text-[#A39B8B] font-semibold">—</span>
                                    );
                                  }

                                  return (
                                    <td
                                      key={`${row.label}-${colIdx}`}
                                      className={`py-2.5 px-4 text-center tabular-nums ${
                                        isGrowthCol
                                          ? 'bg-[#FEF6E0]/75 border-x border-[#D99500]/65 font-bold text-[#0A0A0A]'
                                          : 'text-[#0A0A0A]'
                                      } ${row.isPrice ? 'font-bold text-[13px]' : 'font-medium'}`}
                                    >
                                      {cellContent}
                                    </td>
                                  );
                                })
                              )}
                            </tr>
                          );
                        }),
                      ];
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bottom Disclaimer Note */}
            <div className="flex items-center justify-center gap-2 text-center px-2">
              <Info className="w-4 h-4 text-[#D99500] shrink-0" strokeWidth={2} />
              <p className="font-body text-[11px] sm:text-xs text-[#4B4B48]">
                Prices in INR. GST, Meta WhatsApp message charges, AI calling at ₹4/minute and
                payment gateway fees are separate. Unlimited products does not mean unlimited
                messages, AI usage or integrations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Why VEERHA for E-commerce — 6 Capability Cards */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#FDFBF7] to-[#FAF6EC] border-t border-[#E6E2D8] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-10">
          <div className="text-center flex flex-col items-center gap-3">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 sm:w-12 h-px bg-[#D99500]/75" aria-hidden="true" />
              <span className="font-body text-[10.5px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-[#0A0A0A]">
                WHY VEERHA FOR E-COMMERCE?
              </span>
              <span className="w-8 sm:w-12 h-px bg-[#D99500]/75" aria-hidden="true" />
            </div>

            <h2 className="font-serif text-3xl sm:text-[42px] font-bold tracking-tight leading-[1.12] text-[#0A0A0A]">
              Your store deserves{' '}
              <span className="text-[#D99500]">more than a chatbot.</span>
            </h2>

            <p className="font-body text-xs sm:text-sm text-[#4B4B48] max-w-xl leading-relaxed">
              Use AI to connect product conversations, customer context and follow-up — without
              losing the human support shoppers need when things get complicated.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {WHY_COMMERCE_CARDS.map(({ tag, title, description, Icon }) => (
              <article
                key={tag}
                className="group rounded-2xl bg-white border border-[#E6E2D8] p-6 flex flex-col gap-3 shadow-[0_12px_28px_-14px_rgba(10,10,10,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F4A900] hover:shadow-[0_22px_44px_-14px_rgba(244,169,0,0.24)]"
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#FDF4DC] border border-[#F2C879]/80 text-[#D99500] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#F4A900] group-hover:text-[#0A0A0A] group-hover:border-[#F4A900]">
                    <Icon className="w-4 h-4" strokeWidth={2} />
                  </span>
                  <span className="font-body text-[10.5px] font-bold tracking-[0.11em] uppercase text-[#D99500]">
                    {tag}
                  </span>
                </div>

                <h3 className="font-body text-[15px] sm:text-base font-bold text-[#0A0A0A] leading-snug mt-0.5">
                  {title}
                </h3>

                <p className="font-body text-xs leading-relaxed text-[#4B4B48]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Frequently Asked Questions — 6 2-Column Cards */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAF5E7] via-[#FDFBF7] to-[#FAF8F2] border-t border-[#E6E2D8] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-10">
          <div className="text-center flex flex-col items-center gap-3">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 sm:w-12 h-px bg-[#D99500]/75" aria-hidden="true" />
              <span className="font-body text-[10.5px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-[#0A0A0A]">
                FREQUENTLY ASKED QUESTIONS
              </span>
              <span className="w-8 sm:w-12 h-px bg-[#D99500]/75" aria-hidden="true" />
            </div>

            <h2 className="font-serif text-3xl sm:text-[42px] font-bold tracking-tight leading-[1.12] text-[#0A0A0A]">
              Good to know <span className="text-[#D99500]">before you start.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {COMMERCE_FAQ_CARDS.map((faq) => (
              <article
                key={faq.question}
                className="group rounded-2xl bg-white border border-[#E6E2D8] p-5 sm:p-6 flex items-start gap-4 shadow-[0_10px_26px_-14px_rgba(10,10,10,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F4A900] hover:shadow-[0_18px_36px_-14px_rgba(244,169,0,0.22)]"
              >
                <span className="w-9 h-9 rounded-xl bg-[#FDF4DC] border border-[#F2C879]/80 text-[#D99500] font-body text-sm font-bold flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#F4A900] group-hover:text-[#0A0A0A] group-hover:scale-105">
                  ?
                </span>
                <div>
                  <h3 className="font-body text-[13px] sm:text-[13.5px] font-bold text-[#0A0A0A] leading-snug">
                    {faq.question}
                  </h3>
                  <p className="mt-1.5 font-body text-xs leading-relaxed text-[#4B4B48]">
                    {faq.answer}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Turn Customer Interest Into Action — Bottom CTA Banner */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#FAF8F2] to-[#FAF2DE] border-t border-[#E6E2D8] py-16 sm:py-20">
        {/* Soft Warm Amber Corner Waves */}
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
          fill="none"
          aria-hidden="true"
        >
          <path d="M-40 60 C 120 120, 200 220, 320 330 L -40 330 Z" fill="#F2C879" fillOpacity="0.3" />
          <path d="M1480 40 C 1300 90, 1220 200, 1120 330 L 1480 330 Z" fill="#F4A900" fillOpacity="0.22" />
        </svg>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-3">
            <span className="w-8 sm:w-12 h-px bg-[#D99500]/75" aria-hidden="true" />
            <span className="font-body text-[10.5px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-[#0A0A0A]">
              TURN CUSTOMER INTEREST INTO ACTION
            </span>
            <span className="w-8 sm:w-12 h-px bg-[#D99500]/75" aria-hidden="true" />
          </div>

          <h2 className="font-serif text-3xl sm:text-[44px] font-bold tracking-tight leading-[1.12] text-[#0A0A0A]">
            Make every product{' '}
            <span className="text-[#D99500]">conversation count.</span>
          </h2>

          <p className="font-body text-xs sm:text-sm text-[#4B4B48] max-w-xl leading-relaxed">
            Be where your customers are already talking — on the store, in chat or over email.
            Set up VEERHA to drive higher conversions, smoother orders and a more connected
            experience.
          </p>

          <a
            href="/#contact"
            className="group hover-pill mt-2 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#F4A900] to-[#D99500] hover:from-[#E8B94F] hover:to-[#F4A900] text-[#0A0A0A] font-body text-xs sm:text-[13px] font-bold shadow-[0_14px_28px_-8px_rgba(244,169,0,0.55)]"
          >
            <span>Book an e-commerce demo</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </section>
    </>
  );
}
