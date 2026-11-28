import {
  ArrowRight,
  Globe,
  Mail,
  Database,
  ClipboardCheck,
  Megaphone,
  Users,
  Puzzle,
  Share2,
} from 'lucide-react';

/** Subtle golden-ivory wireframe globe for background */
function BackgroundWireframeGlobe() {
  return (
    <div
      className="pointer-events-none absolute -top-4 -left-8 sm:-left-2 w-[170px] sm:w-[210px] lg:w-[240px] h-[170px] sm:h-[210px] lg:h-[240px] opacity-35 sm:opacity-45 animate-ai-globe-spin"
      aria-hidden="true"
    >
      <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(232,185,79,0.32)_0%,rgba(254,240,138,0.12)_52%,transparent_75%)] blur-xl" />
      <svg viewBox="0 0 320 320" className="w-full h-full" fill="none">
        <circle cx="150" cy="150" r="112" stroke="#D99500" strokeOpacity="0.45" strokeWidth="1.4" />
        <ellipse cx="150" cy="150" rx="76" ry="112" stroke="#D99500" strokeOpacity="0.35" strokeWidth="1.1" />
        <ellipse cx="150" cy="150" rx="38" ry="112" stroke="#D99500" strokeOpacity="0.28" strokeWidth="1" />
        <ellipse cx="150" cy="150" rx="112" ry="74" stroke="#D99500" strokeOpacity="0.32" strokeWidth="1.1" />
        <ellipse cx="150" cy="150" rx="112" ry="34" stroke="#D99500" strokeOpacity="0.4" strokeWidth="1.2" />
        <path
          d="M52 106 C 110 92, 195 92, 248 106 M46 194 C 110 208, 195 208, 254 194"
          stroke="#F4A900"
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeDasharray="4 4"
          className="animate-dash-flow"
        />
        <circle cx="102" cy="86" r="3" fill="#F4A900" />
        <circle cx="196" cy="96" r="2.6" fill="#0A0A0A" fillOpacity="0.6" />
        <circle cx="148" cy="150" r="3.4" fill="#F4A900" />
        <circle cx="88" cy="176" r="2.8" fill="#F4A900" />
        <circle cx="218" cy="182" r="3" fill="#0A0A0A" fillOpacity="0.6" />
      </svg>
    </div>
  );
}

/** Subtle warm-gold AI Human Head Profile + Glowing AI Microchip for background */
function BackgroundAIHeadProfile() {
  return (
    <div
      className="pointer-events-none absolute top-0 -right-6 sm:right-0 lg:right-4 w-[170px] sm:w-[210px] lg:w-[240px] h-[170px] sm:h-[210px] lg:h-[240px] opacity-35 sm:opacity-45 animate-ai-head-drift"
      aria-hidden="true"
    >
      <div className="absolute inset-2 rounded-full bg-[radial-gradient(circle_at_60%_45%,rgba(232,185,79,0.34)_0%,rgba(254,240,138,0.14)_50%,transparent_75%)] blur-xl" />
      <svg viewBox="0 0 320 320" className="w-full h-full" fill="none">
        <defs>
          <linearGradient id="headFillGold" x1="90" y1="30" x2="290" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F2C879" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#E8B94F" stopOpacity="0.22" />
          </linearGradient>
        </defs>
        <path
          d="M278 290 L278 212 C294 185 302 152 300 116 C297 56 246 18 186 20 C134 22 96 52 84 95 C79 112 72 126 56 149 C50 157 52 165 64 168 L69 170 L66 182 C65 186 68 189 72 190 L69 198 C68 202 72 206 76 208 C75 222 82 232 98 235 C118 239 138 235 152 248 L162 290 Z"
          fill="url(#headFillGold)"
        />
        <path
          d="M162 290 L152 248 C138 235 118 239 98 235 C82 232 75 222 76 208 C72 206 68 202 69 198 L72 190 C68 189 65 186 66 182 L69 170 L64 168 C52 165 50 157 56 149 C72 126 79 112 84 95 C96 52 134 22 186 20 C246 18 297 56 300 116 C302 152 294 185 278 212"
          stroke="#D99500"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M114 96 C128 70 160 56 196 58 M110 120 C128 116 144 118 160 122 M252 122 L292 122 M212 174 L212 246"
          stroke="#F4A900"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeDasharray="6 5"
          className="animate-dash-flow"
        />
        <g className="animate-gif-pulse" style={{ transformOrigin: '204px 126px' }}>
          <rect x="166" y="88" width="76" height="76" rx="14" fill="#0A0A0A" stroke="#E8B94F" strokeWidth="2.5" />
          <text x="204" y="138" textAnchor="middle" fill="#F4A900" fontSize="33" fontWeight="800" fontFamily="Poppins, sans-serif">
            AI
          </text>
        </g>
      </svg>
    </div>
  );
}

/** Animated glossy 3D stacked layers icon for the VEERHA CORE subheader */
function CoreLayersIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0 drop-shadow-[0_6px_12px_rgba(244,169,0,0.28)] animate-gif-float" fill="none" aria-hidden="true">
      <path d="M24 38L8 29.5L24 21L40 29.5L24 38Z" fill="#0A0A0A" />
      <path d="M24 30.5L8 22L24 13.5L40 22L24 30.5Z" fill="#F4A900" />
      <path d="M24 23L8 14.5L24 6L40 14.5L24 23Z" fill="#F4A900" stroke="#0A0A0A" strokeOpacity="0.2" strokeWidth="1" />
    </svg>
  );
}

/** 12 continuously animated Black & Yellow SVG icons (zero blue/purple) */
function Feature3DIcon({ id }) {
  const wrap = 'w-12 h-12 shrink-0 drop-shadow-[0_4px_10px_rgba(10,10,10,0.12)] transition-transform duration-200 group-hover:scale-110';

  switch (id) {
    case 'lead-management':
      return (
        <svg viewBox="0 0 52 52" className={`${wrap} animate-gif-float`} fill="none" aria-hidden="true">
          <circle cx="24" cy="27" r="18" fill="#0A0A0A" />
          <circle cx="24" cy="27" r="13" fill="#FAF8F2" />
          <circle cx="24" cy="27" r="8.5" fill="#E8B94F" />
          <circle cx="24" cy="27" r="4" fill="#0A0A0A" />
          <g className="animate-gif-dart">
            <path d="M25 26L41 10" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" />
            <path d="M36 10H42V16L38 14L36 10Z" fill="#F4A900" />
          </g>
          <circle cx="24" cy="27" r="2.2" fill="#F4A900" className="animate-gif-pulse" />
        </svg>
      );

    case 'whatsapp-integration':
      return (
        <svg viewBox="0 0 52 52" className={`${wrap} animate-gif-float`} fill="none" aria-hidden="true">
          <path d="M24 10C14.6 10 7 17.1 7 25.8C7 29.1 8.1 32.1 9.9 34.7L8 42.5L16.2 40.4C18.6 41.6 21.2 42.2 24 42.2C33.4 42.2 41 35.1 41 26.4C41 17.7 33.4 10 24 10Z" fill="#16A34A" />
          <path d="M18.5 19.5C18.1 18.6 17.6 18.6 17.2 18.6H16.1C15.7 18.6 15.1 18.8 14.6 19.3C14.1 19.9 12.8 21.1 12.8 23.5C12.8 26 14.6 28.4 14.9 28.7C15.2 29.1 18.4 34.3 23.6 36.3C27.9 38 28.8 37.6 29.7 37.5C30.7 37.4 32.8 36.2 33.2 35C33.7 33.8 33.7 32.8 33.5 32.5C33.4 32.3 33 32.1 32.4 31.8C31.8 31.5 28.9 30.1 28.3 29.9C27.8 29.7 27.4 29.6 27 30.2C26.6 30.8 25.5 32.1 25.1 32.5C24.8 32.9 24.4 32.9 23.8 32.6C23.2 32.3 21.3 31.7 19.1 29.7C17.4 28.2 16.2 26.3 15.9 25.7C15.5 25.1 15.9 24.8 16.2 24.5C16.5 24.2 16.8 23.8 17.1 23.4C17.4 23 17.5 22.8 17.7 22.3C17.9 21.9 17.8 21.5 17.6 21.2C17.4 20.9 19 20.4 18.5 19.5Z" fill="white" />
          <rect x="27" y="7" width="19" height="13" rx="6.5" fill="#0A0A0A" stroke="#F4A900" strokeWidth="1.5" />
          <circle cx="32.5" cy="13.5" r="1.4" fill="#F4A900" className="animate-gif-dot-1" />
          <circle cx="36.5" cy="13.5" r="1.4" fill="#F4A900" className="animate-gif-dot-2" />
          <circle cx="40.5" cy="13.5" r="1.4" fill="#F4A900" className="animate-gif-dot-3" />
        </svg>
      );

    case 'whatsapp-ai-calling':
      return (
        <svg viewBox="0 0 52 52" className={wrap} fill="none" aria-hidden="true">
          <path
            className="animate-gif-ring"
            d="M13.5 14.5C15.5 12.5 18.5 13 20 15.3L22.2 18.7C23.2 20.3 22.9 22.4 21.4 23.6L19.6 25C20.8 27.9 23.1 30.2 26 31.4L27.4 29.6C28.6 28.1 30.7 27.8 32.3 28.8L35.7 31C38 32.5 38.5 35.5 36.5 37.5C33.8 40.2 29.8 41.3 26.2 40C17.8 37 11 30.2 8 21.8C6.7 18.2 7.8 14.2 10.5 11.5L13.5 14.5Z"
            fill="#0A0A0A"
          />
          <g className="animate-gif-pulse" style={{ transformOrigin: '35.5px 17px' }}>
            <rect x="25" y="9" width="21" height="16" rx="5" fill="#F4A900" stroke="#0A0A0A" strokeWidth="1.4" />
            <text x="35.5" y="20" textAnchor="middle" fill="#0A0A0A" fontSize="9.5" fontWeight="800" fontFamily="Poppins, sans-serif">AI</text>
          </g>
        </svg>
      );

    case 'crm-accounts':
      return (
        <svg viewBox="0 0 52 52" className={`${wrap} animate-gif-float`} fill="none" aria-hidden="true">
          <rect x="7" y="11" width="38" height="30" rx="6" fill="#FAF8F2" stroke="#0A0A0A" strokeWidth="1.5" />
          <path d="M7 17C7 13.7 9.7 11 13 11H39C42.3 11 45 13.7 45 17V20H7V17Z" fill="#0A0A0A" />
          <circle cx="12" cy="15.5" r="1.4" fill="#F4A900" />
          <circle cx="16.5" cy="15.5" r="1.4" fill="#F2C879" />
          <circle cx="17" cy="28" r="4" fill="#0A0A0A" />
          <path d="M11.5 36.5C11.5 33.8 14 32 17 32C20 32 22.5 33.8 22.5 36.5" fill="#F4A900" />
          <rect x="25" y="25" width="15" height="3" rx="1.5" fill="#0A0A0A" className="animate-pulse" />
          <rect x="25" y="30.5" width="11" height="2.5" rx="1.25" fill="#E8B94F" />
          <rect x="25" y="35" width="13" height="2.5" rx="1.25" fill="#E6E2D8" />
        </svg>
      );

    case 'ai-chatbot':
      return (
        <svg viewBox="0 0 52 52" className={`${wrap} animate-gif-float`} fill="none" aria-hidden="true">
          <rect x="22" y="10" width="2.5" height="6" rx="1.2" fill="#0A0A0A" />
          <circle cx="23.2" cy="9" r="2.5" fill="#F4A900" className="animate-gif-pulse" />
          <rect x="8" y="24" width="4" height="10" rx="2" fill="#E8B94F" />
          <rect x="34" y="24" width="4" height="10" rx="2" fill="#E8B94F" />
          <rect x="10" y="16" width="26" height="25" rx="9" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.6" />
          <rect x="14" y="21" width="18" height="12" rx="5" fill="#0A0A0A" />
          <g className="animate-gif-blink">
            <path d="M17.5 26.5C18.2 25.2 19.8 25.2 20.5 26.5" stroke="#F4A900" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M25.5 26.5C26.2 25.2 27.8 25.2 28.5 26.5" stroke="#F4A900" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          <g className="animate-gif-pulse" style={{ transformOrigin: '38px 15px' }}>
            <rect x="30" y="9" width="16" height="12" rx="4" fill="#F4A900" stroke="#0A0A0A" strokeWidth="1.3" />
            <text x="38" y="17.5" textAnchor="middle" fill="#0A0A0A" fontSize="7.5" fontWeight="800" fontFamily="Poppins, sans-serif">AI</text>
          </g>
        </svg>
      );

    case 'whatsapp-broadcast':
      return (
        <svg viewBox="0 0 52 52" className={`${wrap} animate-gif-ring`} fill="none" aria-hidden="true">
          <path d="M14 23L33 13V37L14 27V23Z" fill="#0A0A0A" />
          <rect x="8" y="21" width="8" height="9" rx="3" fill="#F4A900" />
          <path d="M13 30L16 39H20.5L17.5 30H13Z" fill="#0A0A0A" />
          <ellipse cx="33.5" cy="25" rx="3.2" ry="12" fill="#E8B94F" />
          <path d="M39 18C41.5 20.5 41.5 24.5 39 27" stroke="#F4A900" strokeWidth="2" strokeLinecap="round" className="animate-pulse" />
          <circle cx="38" cy="36" r="8" fill="#16A34A" stroke="white" strokeWidth="1.8" className="animate-gif-pulse" style={{ transformOrigin: '38px 36px' }} />
          <path d="M35.3 33.8C35.8 33.2 36.5 33.3 36.8 33.9L37.3 34.7C37.5 35.1 37.3 35.6 36.9 35.9C37.3 36.6 37.9 37.2 38.6 37.6C38.9 37.2 39.4 37 39.8 37.2L40.6 37.7C41.2 38 41.3 38.7 40.7 39.2C39.6 40.1 37.8 39.8 36.2 38.2C34.6 36.6 34.3 34.8 35.3 33.8Z" fill="white" />
        </svg>
      );

    case 'email-marketing':
      return (
        <svg viewBox="0 0 52 52" className={`${wrap} animate-gif-float`} fill="none" aria-hidden="true">
          <rect x="7" y="18" width="38" height="25" rx="5" fill="#0A0A0A" />
          <path d="M9 20L26 32L43 20" stroke="#F4A900" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <g className="animate-gif-pulse" style={{ transformOrigin: '36px 14px' }}>
            <circle cx="36" cy="14" r="6.5" fill="#F4A900" stroke="#0A0A0A" strokeWidth="1.5" />
            <path d="M33.5 14H38.5M36 11.5V16.5" stroke="#0A0A0A" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'virtual-sales-employee':
      return (
        <svg viewBox="0 0 52 52" className={`${wrap} animate-gif-float`} fill="none" aria-hidden="true">
          <circle cx="24" cy="26" r="18" fill="#FDF4DC" stroke="#F4A900" strokeWidth="1.2" />
          <path d="M13 24C13 17.5 17.8 13 24 13C30.2 13 35 17.5 35 24V28H13V24Z" fill="#0A0A0A" />
          <circle cx="24" cy="24" r="7.5" fill="#FDE68A" />
          <path d="M16.5 23C17.5 19 20.5 17.5 24 17.5C27.5 17.5 30.5 19 31.5 23C29 21 26.5 20.5 24 20.5C21.5 20.5 19 21 16.5 23Z" fill="#0A0A0A" />
          <path d="M13.5 41C14.5 35.5 18.5 33 24 33C29.5 33 33.5 35.5 34.5 41" fill="#0A0A0A" />
          <rect x="14.5" y="22" width="3" height="6" rx="1.5" fill="#F4A900" />
          <rect x="30.5" y="22" width="3" height="6" rx="1.5" fill="#F4A900" />
          <g className="animate-gif-pulse" style={{ transformOrigin: '38.5px 37px' }}>
            <rect x="31" y="31" width="15" height="12" rx="4" fill="#F4A900" stroke="#0A0A0A" strokeWidth="1.4" />
            <text x="38.5" y="39.5" textAnchor="middle" fill="#0A0A0A" fontSize="7.5" fontWeight="800" fontFamily="Poppins, sans-serif">AI</text>
          </g>
        </svg>
      );

    case 'payment-gateway':
      return (
        <svg viewBox="0 0 52 52" className={`${wrap} animate-gif-float`} fill="none" aria-hidden="true">
          <rect x="7" y="13" width="34" height="24" rx="5" fill="#0A0A0A" />
          <rect x="7" y="19" width="34" height="5" fill="#F4A900" />
          <rect x="12" y="28" width="10" height="4" rx="1.5" fill="#F2C879" />
          <g className="animate-gif-pulse" style={{ transformOrigin: '37px 31.5px' }}>
            <path d="M37 22L44.5 25V31.5C44.5 36.2 41.3 39.9 37 41.5C32.7 39.9 29.5 36.2 29.5 31.5V25L37 22Z" fill="#16A34A" stroke="white" strokeWidth="1.6" />
            <path d="M34 31.5L36.2 33.7L40.5 29.3" stroke="white" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'marketing-automation':
      return (
        <svg viewBox="0 0 52 52" className={wrap} fill="none" aria-hidden="true">
          <g className="animate-gif-spin">
            <path d="M26 9L28.8 12.8L33.4 11.7L34.3 16.3L38.9 17.5L37.5 22L41 25.2L37.7 28.7L39.3 33.2L34.8 34.7L34.2 39.4L29.6 38.6L26.8 42.5L23.1 39.5L18.5 40.9L17.4 36.3L12.7 35.3L13.9 30.7L10.3 27.6L13.4 24L11.7 19.6L16.1 18L16.6 13.3L21.3 14L24 10L26 9Z" fill="#0A0A0A" />
            <circle cx="25.5" cy="25.5" r="10.5" fill="#262626" />
          </g>
          <path d="M27 17.5L20.5 26.5H25.5L24 34L31 24.5H25.8L27 17.5Z" fill="#F4A900" stroke="#F2C879" strokeWidth="0.8" strokeLinejoin="round" className="animate-gif-pulse" style={{ transformOrigin: '25.5px 25.5px' }} />
        </svg>
      );

    case 'google-reviews':
      return (
        <svg viewBox="0 0 52 52" className={`${wrap} animate-gif-float`} fill="none" aria-hidden="true">
          <rect x="8" y="9" width="28" height="28" rx="8" fill="#FFFFFF" stroke="#E6E2D8" strokeWidth="1.5" />
          <path d="M29 23.3C29 22.6 28.9 22 28.8 21.4H22V24.9H25.9C25.7 25.9 25.1 26.8 24.2 27.4V29.7H27C28.4 28.4 29 26.2 29 23.3Z" fill="#0A0A0A" />
          <path d="M22 30.4C24 30.4 25.7 29.7 27 28.6L24.2 26.4C23.5 26.9 22.8 27.2 22 27.2C20.2 27.2 18.7 26 18.2 24.4H15.3V26.7C16.6 29.1 19.1 30.4 22 30.4Z" fill="#16A34A" />
          <path d="M18.2 24.4C18 23.9 17.9 23.3 17.9 22.8C17.9 22.2 18 21.7 18.2 21.2V18.9H15.3C14.7 20.1 14.4 21.4 14.4 22.8C14.4 24.2 14.7 25.5 15.3 26.7L18.2 24.4Z" fill="#E8B94F" />
          <path d="M22 18.4C23.1 18.4 24.1 18.8 24.9 19.5L27.3 17.1C25.8 15.8 24 15.1 22 15.1C19.1 15.1 16.6 16.4 15.3 18.9L18.2 21.2C18.7 19.6 20.2 18.4 22 18.4Z" fill="#EA4335" />
          <g className="animate-gif-pulse" style={{ transformOrigin: '32.5px 37px' }}>
            <rect x="20" y="31" width="25" height="12" rx="6" fill="#0A0A0A" stroke="#F4A900" strokeWidth="1.5" />
            <text x="32.5" y="39.5" textAnchor="middle" fill="#F4A900" fontSize="8" fontWeight="700">★★★★</text>
          </g>
        </svg>
      );

    case 'reports-activity':
    default:
      return (
        <svg viewBox="0 0 52 52" className={wrap} fill="none" aria-hidden="true">
          <rect x="10" y="30" width="6.5" height="12" rx="2.5" fill="#F2C879" className="animate-gif-bar-1" />
          <rect x="19" y="24" width="6.5" height="18" rx="2.5" fill="#E8B94F" className="animate-gif-bar-2" />
          <rect x="28" y="19" width="6.5" height="23" rx="2.5" fill="#F4A900" className="animate-gif-bar-3" />
          <rect x="37" y="14" width="6.5" height="28" rx="2.5" fill="#0A0A0A" className="animate-gif-bar-4" />
          <g className="animate-gif-float">
            <path d="M11 26C19 23 29 17 39 9" stroke="#0A0A0A" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M33.5 8.5H39.8V14.8" stroke="#0A0A0A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );
  }
}

const CORE_CAPABILITIES = [
  { id: 'lead-management', title: 'Lead Management', desc: 'Capture, assign, track and prioritize every inbound lead.' },
  { id: 'whatsapp-integration', title: 'WhatsApp Integration', desc: 'Manage rich customer conversations directly via WhatsApp.' },
  { id: 'whatsapp-ai-calling', title: 'WhatsApp AI Calling', desc: 'AI voice conversations to qualify leads and log outcomes.' },
  { id: 'crm-accounts', title: 'CRM & Customer Accounts', desc: 'Unified customer profiles, activity timelines and follow-ups.' },
  { id: 'ai-chatbot', title: 'AI Chatbot', desc: 'Answer questions and engage website & chat visitors 24/7.' },
  { id: 'whatsapp-broadcast', title: 'WhatsApp Broadcast', desc: 'Send relevant, targeted campaign updates at scale.' },
  { id: 'email-marketing', title: 'Email Marketing', desc: 'Send campaign emails and nurture customer journeys.' },
  { id: 'virtual-sales-employee', title: 'Virtual Sales Employee', desc: 'Instant AI first response, qualification and smart handoff.' },
  { id: 'payment-gateway', title: 'Payment Gateway', desc: 'Connect seamless payment collection into buyer journeys.' },
  { id: 'marketing-automation', title: 'Marketing Automation', desc: 'Build follow-up sequences, reminders and drip workflows.' },
  { id: 'google-reviews', title: 'Google Review Management', desc: 'Request reviews automatically and monitor guest feedback.' },
  { id: 'reports-activity', title: 'Reports & Team Activity', desc: 'Track lead conversions, response speed and team output.' },
];

const ALSO_CONNECTED_ITEMS = [
  { label: 'Website & Meta Lead Capture', Icon: Globe },
  { label: 'Email Integration', Icon: Mail },
  { label: 'Contact Database', Icon: Database },
  { label: 'Tasks & Reminders', Icon: ClipboardCheck },
  { label: 'Campaign Tracking', Icon: Megaphone },
  { label: 'Human Handover', Icon: Users },
  { label: 'AI Credits & Calling Minutes', Icon: Puzzle },
];

export default function EssentialsConnectedSection() {
  return (
    <div className="relative w-full overflow-hidden bg-[#F5F1E8] py-12 sm:py-16 lg:py-20 border-t border-[#E6E2D8]">
      <BackgroundWireframeGlobe />
      <BackgroundAIHeadProfile />

      {/* Flowing subtle gold wave lines along bottom */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-36 sm:h-44 opacity-55"
        fill="none"
        aria-hidden="true"
      >
        <path d="M-40 165 C 220 95, 420 225, 740 155 C 1030 92, 1240 195, 1480 120" stroke="#F4A900" strokeOpacity="0.35" strokeWidth="1.4" />
        <path d="M-40 182 C 240 112, 440 235, 760 168 C 1050 108, 1260 205, 1480 138" stroke="#D99500" strokeOpacity="0.25" strokeWidth="1.1" />
      </svg>

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Hero Header */}
        <div className="relative flex flex-col items-center text-center pt-1 pb-2">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FDF4DC] border border-[#F2C879] shadow-sm font-body text-[10.5px] sm:text-[11px] font-bold tracking-[0.12em] uppercase text-[#0A0A0A]">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-[#D99500]" fill="currentColor" aria-hidden="true">
              <path d="M8 0.5L9.4 5.2L13.5 2.5L10.8 6.6L15.5 8L10.8 9.4L13.5 13.5L9.4 10.8L8 15.5L6.6 10.8L2.5 13.5L5.2 9.4L0.5 8L5.2 6.6L2.5 2.5L6.6 5.2L8 0.5Z" />
            </svg>
            Included in Every Core Plan
          </span>

          <h2 className="mt-3 font-display text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.14] text-[#0A0A0A]">
            The essentials.{' '}
            <span className="italic font-bold underline decoration-[#F4A900] decoration-[4px] underline-offset-4">
              Already connected.
            </span>
          </h2>

          <p className="mt-2.5 font-body text-xs sm:text-[13.5px] leading-relaxed text-[#4B4B48] max-w-[660px] px-2">
            VEERHA is more than a chatbot or a CRM. Your core toolkit brings customer conversations,
            <br className="hidden sm:block" /> sales activity and follow-ups into one connected workspace.
          </p>
        </div>

        {/* Main Pure Ivory / White Outer Container */}
        <div className="relative z-10 mt-5 rounded-[26px] sm:rounded-[30px] bg-[#FAF8F2]/95 border border-[#E6E2D8] shadow-[0_20px_50px_-16px_rgba(10,10,10,0.08)] p-4 sm:p-6 lg:p-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-5 border-b border-[#E6E2D8]">
            <div className="flex flex-col">
              <span className="font-body text-[11px] font-bold tracking-[0.1em] uppercase text-[#D99500]">
                THE VEERHA CORE
              </span>
              <h3 className="font-display text-lg sm:text-[21px] font-bold text-[#0A0A0A] tracking-tight mt-0.5">
                One subscription. Your everyday growth stack.
              </h3>
            </div>

            <div className="hidden lg:block w-px h-10 bg-[#E6E2D8] shrink-0 mx-2" aria-hidden="true" />

            <div className="flex items-center gap-3.5 lg:max-w-[500px]">
              <CoreLayersIcon />
              <p className="font-body text-xs sm:text-[12.5px] leading-snug text-[#4B4B48] font-medium">
                Start with the core capabilities below, then add the industry modules and advanced
                workflows you need.
              </p>
            </div>
          </div>

          {/* 4x3 Pure White Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
            {CORE_CAPABILITIES.map(({ id, title, desc }) => (
              <div
                key={id}
                className="group relative rounded-[18px] bg-white border border-[#E6E2D8] px-3.5 py-3.5 shadow-[0_6px_18px_-6px_rgba(10,10,10,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E8B94F] hover:shadow-[0_14px_26px_-8px_rgba(244,169,0,0.22)] flex items-center gap-3"
              >
                <ArrowRight
                  className="absolute top-3 right-3 w-3.5 h-3.5 text-[#D99500] transition-all duration-200 group-hover:text-[#0A0A0A] group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
                <Feature3DIcon id={id} />
                <div className="min-w-0 pr-3.5">
                  <h4 className="font-display text-[13px] sm:text-[13.5px] font-bold text-[#0A0A0A] leading-tight">
                    {title}
                  </h4>
                  <p className="font-body text-[11px] text-[#4B4B48] leading-[1.38] mt-1">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Strip */}
          <div className="mt-5 rounded-2xl bg-white border border-[#E6E2D8] px-3 sm:px-4 py-2.5 flex flex-col lg:flex-row lg:flex-nowrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 shrink-0">
              <span className="w-7 h-7 rounded-lg bg-[#FDF4DC] text-[#D99500] flex items-center justify-center shrink-0">
                <Share2 className="w-3.5 h-3.5 animate-gif-pulse" />
              </span>
              <span className="font-display text-[11.5px] font-bold text-[#0A0A0A] leading-tight whitespace-nowrap">
                Also connected:
              </span>
            </div>

            <div className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-x-2.5 xl:gap-x-3.5 gap-y-2 flex-1 min-w-0">
              {ALSO_CONNECTED_ITEMS.map(({ label, Icon }) => (
                <div key={label} className="inline-flex items-center gap-1.5 group min-w-0">
                  <span className="w-6 h-6 rounded-md bg-[#FDF4DC] border border-[#F2C879] text-[#0A0A0A] flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#F4A900]">
                    <Icon className="w-3.5 h-3.5 animate-gif-float" />
                  </span>
                  <span className="font-body text-[10px] xl:text-[10.5px] font-semibold text-[#0A0A0A] leading-[1.2] max-w-[84px] xl:max-w-[92px]">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 xl:px-5 py-2.5 rounded-full bg-[#F4A900] text-[#0A0A0A] font-body text-[11.5px] xl:text-xs font-bold shadow-[0_10px_24px_-6px_rgba(244,169,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E8B94F] whitespace-nowrap shrink-0"
            >
              <span>View Integrations List</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
