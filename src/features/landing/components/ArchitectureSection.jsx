import { useState, useEffect } from 'react';
import {
  Sparkles,
  ArrowRight,
  ArrowDown,
  PhoneCall,
} from 'lucide-react';
import aiRobotMascot from '@/assets/ai-robot-mascot.jpg';
import EssentialsConnectedSection from '@/features/landing/components/EssentialsConnectedSection';

/* Custom 3D-feel Animated Illustrations matching Purple & Lavender theme */
function StageIllustration({ type, active }) {
  if (type === 'capture') {
    return (
      <div className={`relative w-24 h-16 flex items-center justify-center transition-transform duration-300 ${active ? 'scale-105' : ''}`}>
        <div className="w-16 h-11 rounded-xl bg-[#211A31] shadow-md flex flex-col justify-center gap-1.5 px-2.5">
          <span className="w-9 h-1.5 rounded-full bg-white/85" />
          <span className="w-6 h-1.5 rounded-full bg-white/50" />
        </div>
        <div className="animate-ai-float absolute -right-1 bottom-0 w-9 h-9 rounded-full bg-[#32136F] border-2 border-white shadow-lg flex items-center justify-center">
          <PhoneCall className="w-4 h-4 text-white" />
        </div>
      </div>
    );
  }

  if (type === 'engage') {
    return (
      <div className={`relative w-24 h-16 flex items-center justify-center transition-transform duration-300 ${active ? 'scale-105' : ''}`}>
        <div className="relative w-14 h-14 rounded-2xl bg-[#211A31] shadow-[0_10px_24px_-4px_rgba(33,26,49,0.35)] flex items-center justify-center border border-[#4B2A92]">
          <span className="font-display text-base font-bold text-[#EEEAFF] tracking-wider animate-pulse">
            AI
          </span>
          <span className="absolute -left-1.5 top-3 w-1.5 h-2 rounded-l bg-[#4B2A92]" />
          <span className="absolute -left-1.5 bottom-3 w-1.5 h-2 rounded-l bg-[#4B2A92]" />
          <span className="absolute -right-1.5 top-3 w-1.5 h-2 rounded-r bg-[#4B2A92]" />
          <span className="absolute -right-1.5 bottom-3 w-1.5 h-2 rounded-r bg-[#4B2A92]" />
        </div>
      </div>
    );
  }

  if (type === 'manage') {
    return (
      <div className={`relative w-24 h-16 flex flex-col items-center justify-center transition-transform duration-300 ${active ? 'scale-105' : ''}`}>
        <div className="w-20 h-12 rounded-t-lg bg-[#211A31] border-2 border-[#4B2A92] p-1.5 shadow-md flex gap-1.5">
          <div className="w-5 rounded bg-[#32136F] flex items-center justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EEEAFF]" />
          </div>
          <div className="flex-1 rounded bg-white p-1 flex flex-col gap-1">
            <span className="w-full h-1.5 rounded bg-[#4B2A92]" />
            <span className="w-4/5 h-1 rounded bg-[#EEEAFF]" />
            <span className="w-3/5 h-1 rounded bg-[#EEEAFF]" />
          </div>
        </div>
        <div className="w-24 h-1.5 rounded-b-md bg-gradient-to-r from-[#4B2A92] via-[#211A31] to-[#4B2A92]" />
      </div>
    );
  }

  return (
    <div className={`relative w-24 h-16 flex items-end justify-center gap-1.5 pb-1 transition-transform duration-300 ${active ? 'scale-105' : ''}`}>
      <span className="w-3 h-4 rounded-t bg-[#EEEAFF]" />
      <span className="w-3 h-7 rounded-t bg-[#4B2A92]/60" />
      <span className="w-3 h-10 rounded-t bg-[#4B2A92]" />
      <span className="w-3 h-12 rounded-t bg-[#32136F]" />
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 96 64"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M14 48 Q46 34 78 10 M70 10 L79 9 L78 18"
          stroke="#211A31"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

const WORKFLOW_STAGES = [
  {
    num: '1',
    type: 'capture',
    title: 'Capture',
    desc: 'Collect leads from website, WhatsApp, calls & more.',
  },
  {
    num: '2',
    type: 'engage',
    title: 'Engage',
    desc: 'AI replies, qualifies and handles customer queries.',
  },
  {
    num: '3',
    type: 'manage',
    title: 'Manage',
    desc: 'Update CRM, create tasks and track activities automatically.',
  },
  {
    num: '4',
    type: 'grow',
    title: 'Grow',
    desc: 'Convert more leads, improve productivity and boost sales.',
  },
];

export default function ArchitectureSection() {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % WORKFLOW_STAGES.length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="architecture"
      className="relative w-full bg-[#FFFDFB] border-b border-[#EEEAFF] pt-12 md:pt-16 pb-0 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pb-12 md:pb-16 flex flex-col gap-12 md:gap-16">
        {/* Part 1: How VEERHA AI Works? */}
        <div className="flex flex-col gap-6 md:gap-8">
          <div className="text-center flex flex-col items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EEEAFF] border border-[#DDD6F8] shadow-sm font-body text-[11px] font-bold text-[#32136F]">
              <Sparkles className="w-3 h-3 text-[#4B2A92]" /> How It Works
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#211A31] tracking-tight">
              How VEERHA AI Works?
            </h2>
            <p className="font-body text-xs md:text-sm text-[#746D7E] max-w-lg px-2">
              From customer conversations to closed deals — all in one AI-powered workflow.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-5 lg:gap-4">
            {/* Left Floating Mascot */}
            <div className="w-32 h-32 sm:w-40 sm:h-40 lg:w-44 lg:h-44 shrink-0 flex items-center justify-center">
              <img
                src={aiRobotMascot}
                alt="VEERHA AI"
                className="animate-robot-gif w-full h-full object-contain mix-blend-multiply"
                style={{
                  maskImage: 'radial-gradient(circle at center, black 44%, transparent 74%)',
                  WebkitMaskImage: 'radial-gradient(circle at center, black 44%, transparent 74%)',
                }}
              />
            </div>

            {/* 4 Connected Step Cards */}
            <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
              {WORKFLOW_STAGES.map(({ num, type, title, desc }, idx) => {
                const isActive = idx === activeStage;
                return (
                  <div key={title} className="relative flex flex-col lg:flex-row items-center gap-2">
                    <div
                      onMouseEnter={() => setActiveStage(idx)}
                      className={`group w-full h-full rounded-2xl bg-white p-5 flex flex-col items-center text-center gap-3 transition-all duration-300 ${
                        isActive
                          ? 'border-2 border-[#32136F] shadow-[0_14px_30px_-10px_rgba(50,19,111,0.28)] -translate-y-1'
                          : 'border border-[#EEEAFF] shadow-sm hover:-translate-y-1 hover:border-[#4B2A92]'
                      }`}
                    >
                      <StageIllustration type={type} active={isActive} />

                      <div className="inline-flex items-center gap-1.5 mt-1">
                        <span
                          className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center transition-colors ${
                            isActive
                              ? 'bg-[#32136F] text-white'
                              : 'bg-[#EEEAFF] text-[#32136F]'
                          }`}
                        >
                          {num}
                        </span>
                        <h3 className="font-display text-base font-bold text-[#211A31]">{title}</h3>
                      </div>

                      <p className="font-body text-xs text-[#746D7E] leading-relaxed">{desc}</p>
                    </div>

                    {idx < WORKFLOW_STAGES.length - 1 && (
                      <>
                        <ArrowRight
                          className="hidden lg:block w-4 h-4 text-[#4B2A92] shrink-0 -mr-2"
                          aria-hidden="true"
                        />
                        <ArrowDown
                          className="block sm:hidden w-4 h-4 text-[#4B2A92] shrink-0 my-0.5"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: The essentials. Already connected. */}
      <EssentialsConnectedSection />
    </section>
  );
}
