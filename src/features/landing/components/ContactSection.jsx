import { useState } from 'react';
import {
  Mail,
  Building2,
  Pencil,
  ArrowRight,
  MessageSquareText,
  Users,
  Target,
  CheckCircle2,
} from 'lucide-react';

const TRUST_HIGHLIGHTS = [
  { line1: 'Quick', line2: 'Response', Icon: MessageSquareText },
  { line1: 'Expert', line2: 'Guidance', Icon: Users },
  { line1: 'Right', line2: 'Solution', Icon: Target },
];

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-[#F6F3FF] border-t border-[#EEEAFF] py-10 sm:py-12 lg:py-14"
    >
      {/* Subtle bottom-left purple wave lines */}
      <svg
        viewBox="0 0 640 160"
        className="pointer-events-none absolute bottom-0 left-0 w-[420px] sm:w-[560px] h-28 sm:h-36 opacity-50"
        fill="none"
        aria-hidden="true"
      >
        <path d="M-20 130 C 110 75, 220 155, 360 118 C 460 92, 530 138, 620 155" stroke="#4B2A92" strokeOpacity="0.45" strokeWidth="1.2" />
        <path d="M-20 142 C 120 88, 230 162, 370 128 C 470 105, 540 145, 620 160" stroke="#32136F" strokeOpacity="0.3" strokeWidth="1.1" />
      </svg>

      <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Eyebrow, Heading, Subtitle & 3 Highlights */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <div className="inline-flex items-center gap-3">
            <span className="font-body text-[11px] font-bold tracking-[0.12em] uppercase text-[#211A31]">
              CONTACT VEERHA
            </span>
            <span className="w-14 h-px bg-[#4B2A92]" aria-hidden="true" />
          </div>

          <h2 className="mt-3 font-display text-3xl sm:text-[36px] lg:text-[40px] font-bold tracking-tight leading-[1.14] text-[#211A31]">
            Let&apos;s connect your
            <br />
            next <span className="bg-[#EEEAFF] text-[#32136F] px-2 rounded-md">opportunity.</span>
          </h2>

          <p className="mt-3 font-body text-xs sm:text-[13.5px] leading-relaxed text-[#746D7E] max-w-md">
            Tell us what your business needs. Our team can help you explore the right starting
            point.
          </p>

          {/* 3 Trust Highlights */}
          <div className="mt-6 w-full max-w-[400px] flex items-center justify-between gap-3">
            {TRUST_HIGHLIGHTS.map(({ line1, line2, Icon }, idx) => (
              <div key={line1} className="contents">
                <div className="flex flex-col items-center text-center gap-1.5 group">
                  <span className="w-10 h-10 rounded-xl bg-[#EEEAFF] border border-[#DDD6F8] text-[#4B2A92] flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </span>
                  <span className="font-body text-[11.5px] font-semibold text-[#211A31] leading-tight">
                    {line1}
                    <br />
                    {line2}
                  </span>
                </div>
                {idx < TRUST_HIGHLIGHTS.length - 1 && (
                  <span className="w-px h-10 bg-[#DDD6F8] shrink-0" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Pure White Enquiry Form Card */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl bg-white border border-[#EEEAFF] shadow-[0_18px_42px_-16px_rgba(33,26,49,0.10)] p-5 sm:p-7 flex flex-col gap-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Work email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="c-email" className="font-body text-xs font-bold text-[#211A31]">
                Work email <span className="text-[#32136F]">*</span>
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4B2A92]"
                  aria-hidden="true"
                />
                <input
                  id="c-email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#FFFDFB] border border-[#EEEAFF] font-body text-xs sm:text-[13px] text-[#211A31] placeholder:text-[#746D7E] focus:border-[#4B2A92] focus:ring-1 focus:ring-[#4B2A92] transition-colors"
                />
              </div>
            </div>

            {/* Company */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="c-company" className="font-body text-xs font-bold text-[#211A31]">
                Company <span className="text-[#32136F]">*</span>
              </label>
              <div className="relative">
                <Building2
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4B2A92]"
                  aria-hidden="true"
                />
                <input
                  id="c-company"
                  type="text"
                  required
                  placeholder="Company name"
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#FFFDFB] border border-[#EEEAFF] font-body text-xs sm:text-[13px] text-[#211A31] placeholder:text-[#746D7E] focus:border-[#4B2A92] focus:ring-1 focus:ring-[#4B2A92] transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Enquiry details */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="c-notes" className="font-body text-xs font-bold text-[#211A31]">
              Enquiry details <span className="text-[#32136F]">*</span>
            </label>
            <div className="relative">
              <Pencil
                className="pointer-events-none absolute left-3 top-3 w-4 h-4 text-[#4B2A92]"
                aria-hidden="true"
              />
              <textarea
                id="c-notes"
                rows={3}
                required
                placeholder="Tell us about your channels, CRM, or industry workflows..."
                className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#FFFDFB] border border-[#EEEAFF] font-body text-xs sm:text-[13px] text-[#211A31] placeholder:text-[#746D7E] focus:border-[#4B2A92] focus:ring-1 focus:ring-[#4B2A92] transition-colors resize-y"
              />
            </div>
          </div>

          {/* Privacy consent */}
          <label className="inline-flex items-start sm:items-center gap-2.5 font-body text-xs text-[#746D7E] cursor-pointer pt-0.5">
            <input
              type="checkbox"
              required
              className="mt-0.5 sm:mt-0 rounded border-[#DDD6F8] text-[#32136F] focus:ring-[#4B2A92]"
            />
            <span>
              I agree to the{' '}
              <a
                href="#privacy"
                className="text-[#32136F] font-semibold underline decoration-[#4B2A92] underline-offset-2 hover:text-[#4B2A92]"
              >
                privacy policy
              </a>{' '}
              and to being contacted about my enquiry. <span className="text-[#32136F]">*</span>
            </span>
          </label>

          {/* Deep Purple Primary Submit Button */}
          <div className="pt-1 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#32136F] text-white font-body text-xs font-bold shadow-[0_10px_24px_-6px_rgba(50,19,111,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4B2A92]"
            >
              <span>Send Enquiry</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            {submitted && (
              <span className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-[#211A31]">
                <CheckCircle2 className="w-4 h-4 text-[#4B2A92]" />
                Your enquiry has been sent to the VEERHA team.
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
