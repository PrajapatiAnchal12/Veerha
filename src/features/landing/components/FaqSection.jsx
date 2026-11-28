import { useState, useEffect, useRef } from 'react';
import {
  Plus,
  Minus,
  Layers,
  Tag,
  Clock,
  ShieldCheck,
  Headset,
  Lightbulb,
  MessageSquare,
} from 'lucide-react';
import faqWorkspace from '@/assets/faq-workspace.jpg';

const FAQ_ITEMS = [
  {
    id: 'what-is-veerha',
    question: 'What is VEERHA?',
    answer:
      'VEERHA is an all-in-one business platform that helps you manage leads, customers, operations and workflows across multiple industries.',
    Icon: null,
  },
  {
    id: 'industries',
    question: 'Which industries does VEERHA support?',
    answer:
      'VEERHA supports Hotels & Hospitality, Real Estate, E-commerce & Retail, Mobility, Vacation Rentals & Stays, Services & Agencies, plus custom enterprise workflows built on one connected core.',
    Icon: Layers,
  },
  {
    id: 'pricing-include',
    question: 'What do the pricing plans include?',
    answer:
      'Every Core plan includes lead management, CRM, WhatsApp integration, chatbot and broadcast tools, automation workflows, customer history, payment links and reporting, with optional industry packs and AI credits.',
    Icon: Tag,
  },
  {
    id: 'getting-started',
    question: 'How long does it take to get started?',
    answer:
      'Most Core workspaces go live within a few days with quick onboarding, WhatsApp connection and pre-built templates. Custom industry setups and integrations follow a guided rollout.',
    Icon: Clock,
  },
  {
    id: 'security',
    question: 'Is my data secure with VEERHA?',
    answer:
      'Yes. VEERHA protects your business and customer records with encrypted transport, role-based access permissions and isolated workspace controls across teams and locations.',
    Icon: ShieldCheck,
  },
  {
    id: 'support',
    question: 'Do you offer support after purchase?',
    answer:
      'Yes. Every plan includes responsive ongoing support, onboarding guidance and workflow help, while Business and Enterprise tiers offer priority support and dedicated account assistance.',
    Icon: Headset,
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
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
      id="faq"
      className="relative w-full overflow-hidden bg-[#FAF8F2] border-b border-[#E6E2D8] py-10 sm:py-12 lg:py-14"
    >
      {/* Decorative soft golden-ivory wave accents */}
      <svg
        viewBox="0 0 1440 480"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
        fill="none"
        aria-hidden="true"
      >
        <path d="M0 0 H380 C 310 110, 140 160, 0 240 Z" fill="#FDF4DC" fillOpacity="0.45" />
        <path
          d="M-40 430 C 260 365, 580 470, 920 420 C 1180 385, 1320 340, 1480 270 L 1480 480 L -40 480 Z"
          fill="#FDF4DC"
          fillOpacity="0.35"
        />
      </svg>

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Circular Desk Photo + 4 Continuously Orbiting Icons */}
        <div className="lg:col-span-5 flex items-center justify-center py-6 sm:py-4">
          <div className="relative w-[260px] h-[260px] sm:w-[325px] sm:h-[325px] lg:w-[350px] lg:h-[350px]">
            {/* Circular Photo */}
            <div className="pointer-events-none absolute inset-0 rounded-full ring-4 ring-white shadow-[0_24px_50px_-14px_rgba(10,10,10,0.16)] overflow-hidden">
              <img
                src={faqWorkspace}
                alt="VEERHA platform workspace"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Playful Top-Right Spark Strokes */}
            <svg
              viewBox="0 0 36 36"
              className="pointer-events-none absolute -top-2 right-6 sm:right-8 w-8 h-8 text-[#F4A900] animate-pulse"
              fill="none"
              aria-hidden="true"
            >
              <path d="M8 22L13 10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M16 25L25 14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M21 28L31 24" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>

            {/* Continuous Circular Orbit Ring + 4 Upright Counter-Rotating Icon Cards */}
            <div className="group/orbit pointer-events-none absolute -inset-4 rounded-full border border-[#F4A900]/60 animate-orbit-cw group-hover/orbit:[animation-play-state:paused] z-20">
              {/* Top (0 deg) */}
              <div className="pointer-events-auto group/item absolute -top-5 left-1/2 -translate-x-1/2">
                <div
                  title="Quick Answers"
                  className="relative animate-orbit-ccw group-hover/orbit:[animation-play-state:paused] cursor-pointer rounded-2xl bg-white border border-[#E6E2D8] px-3 py-2 shadow-[0_14px_30px_-8px_rgba(10,10,10,0.14)] flex items-center gap-2 transition-transform duration-200 group-hover/item:scale-110 group-hover/item:border-[#F4A900]"
                >
                  <span className="w-7 h-6 rounded-lg bg-[#F4A900] text-[#0A0A0A] font-display text-xs font-extrabold flex items-center justify-center shadow-sm">
                    ?
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="w-10 h-1.5 rounded-full bg-[#0A0A0A]" />
                    <span className="w-7 h-1.5 rounded-full bg-[#F2C879]" />
                  </div>
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-[#0A0A0A] text-[#F4A900] font-body text-[10.5px] font-semibold whitespace-nowrap shadow-md opacity-0 translate-y-1 transition-all duration-200 group-hover/item:opacity-100 group-hover/item:translate-y-0">
                    Quick Answers
                  </span>
                </div>
              </div>

              {/* Right (90 deg) */}
              <div className="pointer-events-auto group/item absolute top-1/2 -right-6 -translate-y-1/2">
                <div
                  title="Dedicated Support"
                  className="relative animate-orbit-ccw group-hover/orbit:[animation-play-state:paused] cursor-pointer w-12 h-12 rounded-2xl bg-white border border-[#E6E2D8] shadow-[0_14px_30px_-8px_rgba(10,10,10,0.14)] flex items-center justify-center transition-transform duration-200 group-hover/item:scale-110 group-hover/item:border-[#F4A900]"
                >
                  <Headset className="w-6 h-6 text-[#D99500]" strokeWidth={2} />
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-[#0A0A0A] text-[#F4A900] font-body text-[10.5px] font-semibold whitespace-nowrap shadow-md opacity-0 translate-y-1 transition-all duration-200 group-hover/item:opacity-100 group-hover/item:translate-y-0">
                    Dedicated Support
                  </span>
                </div>
              </div>

              {/* Bottom (180 deg) */}
              <div className="pointer-events-auto group/item absolute -bottom-6 left-1/2 -translate-x-1/2">
                <div
                  title="Smart Setup"
                  className="relative animate-orbit-ccw group-hover/orbit:[animation-play-state:paused] cursor-pointer w-12 h-12 rounded-2xl bg-white border border-[#E6E2D8] shadow-[0_14px_30px_-8px_rgba(10,10,10,0.14)] flex items-center justify-center transition-transform duration-200 group-hover/item:scale-110 group-hover/item:border-[#F4A900]"
                >
                  <Lightbulb className="w-6 h-6 text-[#D99500]" strokeWidth={2} />
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-[#0A0A0A] text-[#F4A900] font-body text-[10.5px] font-semibold whitespace-nowrap shadow-md opacity-0 translate-y-1 transition-all duration-200 group-hover/item:opacity-100 group-hover/item:translate-y-0">
                    Smart Setup
                  </span>
                </div>
              </div>

              {/* Left (270 deg) */}
              <div className="pointer-events-auto group/item absolute top-1/2 -left-6 -translate-y-1/2">
                <div
                  title="Instant Chat"
                  className="relative animate-orbit-ccw group-hover/orbit:[animation-play-state:paused] cursor-pointer w-12 h-12 rounded-2xl bg-white border border-[#E6E2D8] shadow-[0_14px_30px_-8px_rgba(10,10,10,0.14)] flex items-center justify-center transition-transform duration-200 group-hover/item:scale-110 group-hover/item:border-[#F4A900]"
                >
                  <MessageSquare className="w-6 h-6 text-[#D99500]" strokeWidth={2} />
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-[#0A0A0A] text-[#F4A900] font-body text-[10.5px] font-semibold whitespace-nowrap shadow-md opacity-0 translate-y-1 transition-all duration-200 group-hover/item:opacity-100 group-hover/item:translate-y-0">
                    Instant Chat
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Heading + Interactive Accordion */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex flex-col items-start">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FDF4DC] border border-[#F2C879] text-[#0A0A0A] font-body text-[11px] font-bold tracking-[0.08em] uppercase">
              FAQ
            </span>

            <h2 className="mt-2.5 font-display text-2xl sm:text-[34px] lg:text-[38px] font-bold tracking-tight leading-[1.16] text-[#0A0A0A]">
              Frequently Asked{' '}
              <span className="relative inline-block text-[#0A0A0A]">
                Questions
                <svg
                  viewBox="0 0 210 12"
                  className="absolute left-0 -bottom-1 w-full h-2.5 text-[#F4A900]"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8.5C58 2.5 148 2 207 7.5"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-3 font-body text-xs sm:text-[13.5px] text-[#4B4B48]">
              Find quick answers to common questions about VEERHA, pricing, features and setup.
            </p>
          </div>

          {/* 6 Accordion Cards */}
          <div className="mt-5 flex flex-col gap-2.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const { id, question, answer, Icon } = item;

              return (
                <div
                  key={id}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                  className={`transition-all duration-500 ease-out ${
                    visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                >
                  <div
                    className={`overflow-hidden rounded-2xl transition-all duration-200 bg-white ${
                      isOpen
                        ? 'border-2 border-[#0A0A0A] shadow-[0_14px_32px_-10px_rgba(10,10,10,0.14)]'
                        : 'border border-[#E6E2D8] shadow-[0_4px_14px_-6px_rgba(10,10,10,0.06)] hover:border-[#E8B94F]'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      className={`w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#0A0A0A] text-[#FAF8F2]'
                          : 'bg-white text-[#0A0A0A] hover:bg-[#FAF8F2]'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        {!isOpen && Icon && (
                          <Icon className="w-4 h-4 text-[#D99500] shrink-0" />
                        )}
                        <span className="font-display text-xs sm:text-[14px] font-bold leading-snug">
                          {question}
                        </span>
                      </span>
                      <span className="shrink-0">
                        {isOpen ? (
                          <Minus className="w-4 h-4 text-[#F4A900]" />
                        ) : (
                          <Plus className="w-4 h-4 text-[#0A0A0A]" />
                        )}
                      </span>
                    </button>

                    {/* Smooth Expandable Answer */}
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-4 sm:px-5 py-3.5 font-body text-xs sm:text-[13px] leading-relaxed text-[#4B4B48] bg-white">
                          {answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
