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
    <div className="w-full bg-[#111111] text-[#FAF8F2] border-y border-[#2A2A2A] py-2.5 overflow-hidden">
      <div className="animate-ticker-ltr items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {TICKER_VERTICES.map(({ label, Icon, pill, badge }) => (
              <div key={`${dup}-${label}`} className="flex items-center">
                <div
                  className={`relative mx-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-body text-xs font-medium tracking-wide transition-all duration-200 cursor-default ${
                    pill
                      ? 'bg-[#1C1C1C] text-[#FAF8F2] border border-[#E8B94F]/55 shadow-sm'
                      : 'text-[#E2DFD7] hover:bg-[#1C1C1C] hover:text-[#FAF8F2]'
                  }`}
                >
                  <Icon className="w-4 h-4 text-[#E8B94F] shrink-0" />
                  <span>{label}</span>
                  {badge && (
                    <span className="ml-0.5 -mt-3 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#F4A900] text-[#0A0A0A] text-[10px] font-bold leading-none shadow-sm">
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
