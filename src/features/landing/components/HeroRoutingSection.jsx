import { useState, useEffect } from 'react';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Play,
  MessageSquare,
  Filter,
  Layers,
  CalendarCheck,
  Cpu,
  Check,
  Phone,
  Globe,
  MessageCircle,
} from 'lucide-react';
import { ROUTING_NODES } from '@/features/landing/data/landingData';
import aiRobotMascot from '@/assets/ai-robot-mascot.jpg';

const NODE_KEYS = ['whatsapp', 'voice', 'ads'];

const CHANNEL_META = {
  whatsapp: {
    Icon: MessageCircle,
    iconColor: 'text-[#E8B94F]',
    accuracy: '97.3%',
    steps: ['Understand Intent', 'Extract Details', 'Prepare Response'],
  },
  voice: {
    Icon: Phone,
    iconColor: 'text-[#E8B94F]',
    accuracy: '99.1%',
    steps: ['Transcribe Voice', 'Lock Slot', 'Dispatch Pin'],
  },
  ads: {
    Icon: Globe,
    iconColor: 'text-[#E8B94F]',
    accuracy: '97.8%',
    steps: ['Score Lead', 'Verify Stock', 'Route Quote'],
  },
};

const FLOATING_CHIPS = [
  { label: 'AI Conversations', Icon: MessageSquare, delay: '0s', offset: 'lg:ml-2' },
  { label: 'Lead Capture', Icon: Filter, delay: '0.6s', offset: 'lg:ml-6' },
  { label: 'CRM Updates', Icon: Layers, delay: '1.2s', offset: 'lg:ml-7' },
  { label: 'Automated Follow-ups', Icon: CalendarCheck, delay: '1.8s', offset: 'lg:ml-3' },
];

export default function HeroRoutingSection() {
  const [activeKey, setActiveKey] = useState('whatsapp');
  const [pulseStep, setPulseStep] = useState(0);
  const [chipActive, setChipActive] = useState(0);

  const activeNode = ROUTING_NODES[activeKey];
  const meta = CHANNEL_META[activeKey];

  useEffect(() => {
    setPulseStep(0);
    const timer = setInterval(() => {
      setPulseStep((prev) => (prev + 1) % 3);
    }, 1100);
    return () => clearInterval(timer);
  }, [activeKey]);

  useEffect(() => {
    const chipTimer = setInterval(() => {
      setChipActive((prev) => (prev + 1) % FLOATING_CHIPS.length);
    }, 1000);
    return () => clearInterval(chipTimer);
  }, []);

  return (
    <section
      id="routing"
      className="relative w-full min-h-[calc(100vh-48px)] flex items-center overflow-hidden bg-gradient-to-br from-[#FAF8F2] via-[#FFFFFF] to-[#F5F1E6] text-[#0A0A0A]"
    >
      {/* Subtle Warm Yellow Ambient Glows on Light Ivory Banner */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="animate-ai-float absolute -top-24 left-1/3 w-[420px] h-[420px] rounded-full bg-[#F4A900]/20 blur-3xl" />
        <div className="animate-ai-float-slow absolute bottom-0 right-10 w-[360px] h-[360px] rounded-full bg-[#F2C879]/35 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-8 py-3 lg:py-4 flex flex-col gap-3.5 lg:gap-4">
        {/* Top Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 flex flex-col gap-3.5">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-[#FDF4DC] border border-[#F2C879] shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#D99500]" />
              <span className="font-body text-[11px] font-bold text-[#0A0A0A]">
                AI-Powered Platform · 1.4s Avg Response
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-[30px] lg:text-[36px] lg:leading-[44px] tracking-[-0.8px] font-bold text-[#0A0A0A]">
              Your team handles the{' '}
              <span className="relative inline-block font-serif italic font-normal text-[#0A0A0A]">
                human
                <svg
                  className="absolute left-0 -bottom-1 w-full h-2.5 text-[#F4A900]"
                  viewBox="0 0 120 10"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M2 7C35 2 85 2 118 6" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
                </svg>
              </span>{' '}
              moments.
              <br />
              VEERHA routes the rest.
            </h1>

            <p className="font-body text-xs md:text-sm leading-relaxed text-[#4B4B48] max-w-xl">
              Lead capture, AI conversations, CRM updates, and follow-ups unified in one
              deterministic workflow—with clean human handoff.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-0.5">
              <a
                href="#contact"
                className="group hover-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F4A900] text-[#0A0A0A] font-body text-xs font-bold shadow-[0_10px_26px_-6px_rgba(244,169,0,0.45)] hover:bg-[#E8B94F]"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>See VEERHA in action</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href="#verticals"
                className="hover-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E6E2D8] bg-white text-[#0A0A0A] font-body text-xs font-semibold hover:border-[#0A0A0A] shadow-sm"
              >
                <Play className="w-3 h-3 fill-[#D99500] text-[#D99500]" />
                <span>Explore verticals</span>
              </a>
            </div>
          </div>

          {/* Right: Animated Robot (seamless blend on light ivory) + Signal Pulses + 4 Floating Chips */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end gap-1">
            <div className="relative w-40 sm:w-44 h-40 sm:h-44 shrink-0 flex items-center justify-center">
              <span className="absolute w-32 h-32 rounded-full bg-[#F4A900]/25 blur-xl animate-pulse" aria-hidden="true" />
              <img
                src={aiRobotMascot}
                alt="VEERHA AI Assistant"
                className="animate-robot-gif w-full h-full object-contain mix-blend-multiply"
                style={{
                  maskImage: 'radial-gradient(circle at center, black 44%, transparent 74%)',
                  WebkitMaskImage: 'radial-gradient(circle at center, black 44%, transparent 74%)',
                }}
              />
            </div>

            {/* Curved Connector Lines + Animated Yellow Pulses */}
            <svg
              className="hidden sm:block w-14 h-36 -mx-2 shrink-0 text-[#D99500]"
              viewBox="0 0 64 176"
              fill="none"
              aria-hidden="true"
            >
              <path id="botLine1" d="M2 95 C24 85, 28 22, 62 20" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
              <path id="botLine2" d="M2 95 C26 90, 32 64, 62 62" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
              <path id="botLine3" d="M2 95 C26 98, 32 108, 62 110" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
              <path id="botLine4" d="M2 95 C24 108, 28 152, 62 156" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />

              <circle r="3" fill="#0A0A0A">
                <animateMotion dur="1.4s" repeatCount="indefinite"><mpath href="#botLine1" /></animateMotion>
              </circle>
              <circle r="3" fill="#F4A900">
                <animateMotion dur="1.6s" begin="0.35s" repeatCount="indefinite"><mpath href="#botLine2" /></animateMotion>
              </circle>
              <circle r="3" fill="#0A0A0A">
                <animateMotion dur="1.5s" begin="0.7s" repeatCount="indefinite"><mpath href="#botLine3" /></animateMotion>
              </circle>
              <circle r="3" fill="#F4A900">
                <animateMotion dur="1.7s" begin="1.05s" repeatCount="indefinite"><mpath href="#botLine4" /></animateMotion>
              </circle>
            </svg>

            <div className="hidden sm:flex flex-col gap-2 relative z-10">
              {FLOATING_CHIPS.map(({ label, Icon, delay, offset }, idx) => {
                const isLit = idx === chipActive;
                return (
                  <div
                    key={label}
                    style={{ animationDelay: delay }}
                    className={`animate-ai-float-slow ${offset} flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all duration-300 ${
                      isLit
                        ? 'bg-white border border-[#F4A900] shadow-[0_10px_26px_-6px_rgba(244,169,0,0.38)] -translate-x-1 scale-[1.03]'
                        : 'bg-white/95 border border-[#E6E2D8] shadow-[0_8px_22px_-6px_rgba(10,10,10,0.08)]'
                    }`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-[#F4A900] text-[#0A0A0A] flex items-center justify-center shrink-0 shadow-sm">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span className="font-body text-xs font-bold text-[#0A0A0A] whitespace-nowrap">
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Jet Black & Yellow AI Execution Panel */}
        <div className="rounded-2xl bg-[#121212] text-[#FAF8F2] border border-[#2B2B2B] overflow-hidden shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)]">
          <div className="px-4 py-2 border-b border-[#262626] bg-[#181818] flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 font-body text-xs font-semibold text-[#FAF8F2]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F4A900] animate-pulse" />
                AI Agent: VEERHA
              </span>
              <span className="text-white/20">|</span>
              <span className="inline-flex items-center gap-1.5 font-body text-xs text-[#CFCBC2]">
                <span className="inline-flex items-end gap-0.5 h-3" aria-hidden="true">
                  <span className="w-0.5 h-1.5 bg-[#F4A900] rounded-full animate-pulse" />
                  <span className="w-0.5 h-3 bg-[#F4A900] rounded-full animate-pulse" style={{ animationDelay: '150ms' }} />
                  <span className="w-0.5 h-2 bg-[#F4A900] rounded-full animate-pulse" style={{ animationDelay: '300ms' }} />
                  <span className="w-0.5 h-2.5 bg-[#F4A900] rounded-full animate-pulse" style={{ animationDelay: '450ms' }} />
                </span>
                Live Execution
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#222222] border border-[#F4A900]/40 font-body text-[11px] text-[#F2C879]">
                <Sparkles className="w-3 h-3 text-[#F4A900]" /> {meta.accuracy} Accuracy
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-body text-xs text-[#A3A3A3]">Channel:</span>
              {NODE_KEYS.map((key) => {
                const isActive = key === activeKey;
                const { Icon, iconColor } = CHANNEL_META[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveKey(key)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-body text-xs font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-[#F4A900] text-[#0A0A0A] border border-[#F4A900] shadow-[0_0_16px_-3px_rgba(244,169,0,0.6)]'
                        : 'bg-[#1E1E1E] border border-white/10 text-[#CFCBC2] hover:text-white hover:border-[#F4A900]/60'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#0A0A0A]' : iconColor}`} />
                    <span>{ROUTING_NODES[key].label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3 Execution Cards */}
          <div key={activeKey} className="p-3 grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
            {/* Card 1 */}
            <div
              style={{ animationDelay: '0ms' }}
              className={`animate-msg-pop lg:col-span-4 rounded-xl bg-[#1A1A1A] p-3 flex flex-col justify-between gap-2 transition-all duration-300 border ${
                pulseStep === 0
                  ? 'border-[#F4A900] shadow-[0_0_24px_-6px_rgba(244,169,0,0.4)]'
                  : 'border-[#2E2E2E]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-[#FAF8F2]">
                  <MessageSquare className="w-3.5 h-3.5 text-[#F4A900]" />
                  Incoming Conversation
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F4A900]/15 border border-[#F4A900]/40 font-mono text-[11px] text-[#F4A900] tabular-nums">
                  {activeNode.latency}
                </span>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-[#FAF8F2]">{activeNode.lead}</p>
                <p className="font-body text-xs leading-snug text-[#CFCBC2] mt-0.5">
                  {activeNode.quote}
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div
              style={{ animationDelay: '280ms' }}
              className={`animate-msg-pop lg:col-span-4 rounded-xl bg-[#1A1A1A] p-3 flex flex-col justify-between gap-2 transition-all duration-300 border ${
                pulseStep === 1
                  ? 'border-[#F4A900] shadow-[0_0_24px_-6px_rgba(244,169,0,0.4)]'
                  : 'border-[#2E2E2E]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-[#FAF8F2]">
                  <Cpu className="w-3.5 h-3.5 text-[#F4A900]" /> AI Processing
                </span>
                <span className="font-mono text-[11px] text-[#F2C879]">
                  {activeNode.intent} · {activeNode.value}
                </span>
              </div>

              <div className="relative flex items-start justify-between gap-2 pt-0.5">
                <div className="absolute left-6 right-6 top-3.5 h-[1.5px] bg-[#333333]" aria-hidden="true" />
                {meta.steps.map((step, i) => {
                  const done = i <= pulseStep;
                  return (
                    <div key={step} className="relative z-10 flex-1 flex flex-col items-center text-center gap-1">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                          done
                            ? 'bg-[#F4A900] text-[#0A0A0A] shadow-[0_0_14px_rgba(244,169,0,0.65)]'
                            : 'bg-[#121212] border border-[#3F3F3F] text-[#9E9E9E]'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                      </span>
                      <span className={`font-body text-[10px] leading-tight ${done ? 'text-[#FAF8F2] font-medium' : 'text-[#9E9E9E]'}`}>
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Card 3 */}
            <div
              style={{ animationDelay: '560ms' }}
              className={`animate-msg-pop lg:col-span-4 rounded-xl bg-[#1A1A1A] p-3 flex flex-col justify-between gap-2 transition-all duration-300 border ${
                pulseStep === 2
                  ? 'border-[#F4A900] shadow-[0_0_24px_-6px_rgba(244,169,0,0.4)]'
                  : 'border-[#2E2E2E]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-[#F4A900]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#F4A900]" /> Outcome
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F4A900]/15 border border-[#F4A900]/40 font-body text-[10px] font-semibold text-[#F4A900]">
                  Handoff Complete
                </span>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-[#FAF8F2]">
                  {activeNode.action}
                </p>
                <p className="font-body text-xs leading-snug text-[#CFCBC2] mt-0.5">
                  {activeNode.outcome}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
