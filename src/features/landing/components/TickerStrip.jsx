import { Hotel, Car, ShoppingBag, Building2, Home, Briefcase } from 'lucide-react';

const TICKER_VERTICES = [
  { label: 'VEERHA HOTELS', Icon: Hotel, pill: true },
  { label: 'VEERHA MOBILITY', Icon: Car, badge: '6' },
  { label: 'VEERHA COMMERCE', Icon: ShoppingBag, badge: '24' },
  { label: 'VEERHA REALTY', Icon: Building2 },
  { label: 'VEERHA STAYS', Icon: Home, badge: '12' },
  { label: 'SERVICES & AGENCIES', Icon: Briefcase },
];

export default function TickerStrip() {
  return (
    <div className="w-full bg-[#211A31] text-[#FFFDFB] border-y border-[#382D54] py-2.5 overflow-hidden">
      <div className="animate-ticker-ltr items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {TICKER_VERTICES.map(({ label, Icon, pill, badge }) => (
              <div key={`${dup}-${label}`} className="flex items-center">
                <div
                  className={`relative mx-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-body text-xs font-medium tracking-wide transition-all duration-200 cursor-default ${
                    pill
                      ? 'bg-[#2B2242] text-[#FFFDFB] border border-[#4B2A92] shadow-sm'
                      : 'text-[#EEEAFF] hover:bg-[#2B2242] hover:text-[#FFFDFB]'
                  }`}
                >
                  <Icon className="w-4 h-4 text-[#EEEAFF] shrink-0" />
                  <span>{label}</span>
                  {badge && (
                    <span className="ml-0.5 -mt-3 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#4B2A92] text-white text-[10px] font-bold leading-none shadow-sm">
                      {badge}
                    </span>
                  )}
                </div>
                <span className="w-px h-4 bg-white/15 shrink-0" aria-hidden="true" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
