import { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Verified,
  Sprout,
  Zap,
  Package,
  ShoppingBag,
  ShoppingCart,
  Clock,
  Layers,
  Truck,
  RefreshCw,
  Bell,
  Play,
  Pause,
  Sparkles,
  MessageCircle,
  Star,
  Bot,
  ArrowUpRight,
} from 'lucide-react';
import { COMMERCE_REELS } from '@/features/commerce/data/commerceData';

const REEL_TAB_ICONS = {
  'cart-recovery': ShoppingCart,
  'after-hours': Clock,
  'order-updates': Package,
  'repeat-purchase': RefreshCw,
  integrations: Layers,
};

function StageCursor({ cursor, speed, paused }) {
  const [pos, setPos] = useState({ x: cursor.startX, y: cursor.startY });
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    setPos({ x: cursor.startX, y: cursor.startY });
    setClicking(false);
    if (paused) return undefined;

    const moveTimer = setTimeout(() => {
      setPos({ x: cursor.targetX, y: cursor.targetY });
    }, Math.round(180 / speed));

    const clickTimer = setTimeout(() => {
      setClicking(true);
    }, Math.round(cursor.clickAt / speed));

    const releaseTimer = setTimeout(() => {
      setClicking(false);
    }, Math.round((cursor.clickAt + 420) / speed));

    return () => {
      clearTimeout(moveTimer);
      clearTimeout(clickTimer);
      clearTimeout(releaseTimer);
    };
  }, [cursor, speed, paused]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute z-30"
      style={{
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        transition: `left ${Math.round(680 / speed)}ms cubic-bezier(0.22, 1, 0.36, 1), top ${Math.round(680 / speed)}ms cubic-bezier(0.22, 1, 0.36, 1)`,
      }}
    >
      {clicking && (
        <span className="animate-click-ripple absolute left-1 top-1 w-8 h-8 rounded-full border-2 border-[#09090B] bg-[#09090B]/20" />
      )}
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        className={`drop-shadow-md transition-transform duration-150 ${
          clicking ? 'scale-90' : 'scale-100'
        }`}
      >
        <path
          d="M5 3L19 11.5L12.5 13.5L9.5 20L5 3Z"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function BrowserChrome({ url, rightLabel }) {
  return (
    <div className="px-4 py-2 border-b border-[#E5E7EB] bg-[#F9FAFB] text-[#6B7280] flex items-center justify-between text-xs font-body">
      <div className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-[#FCA5A5]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#FCD34D]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#86EFAC]" />
      </div>
      <span className="px-3 py-0.5 rounded bg-white border border-[#E5E7EB] text-[#374151]">
        {url}
      </span>
      <span className="text-[#09090B] font-semibold">{rightLabel || ''}</span>
    </div>
  );
}

function SceneRenderer({ scene, speed, paused }) {
  const [bagAdded, setBagAdded] = useState(false);
  const [typedName, setTypedName] = useState('');
  const [typedCity, setTypedCity] = useState('');
  const [visibleMsgs, setVisibleMsgs] = useState(1);
  const [rowSelected, setRowSelected] = useState(false);
  const [dayCount, setDayCount] = useState(1);

  useEffect(() => {
    if (scene.type !== 'day-tracker') return undefined;
    setDayCount(1);
    if (paused) return undefined;
    const interval = setInterval(() => {
      setDayCount((prev) => (prev >= 45 ? 45 : prev + 2));
    }, Math.round(95 / speed));
    return () => clearInterval(interval);
  }, [scene, speed, paused]);

  useEffect(() => {
    setBagAdded(false);
    if (scene.type !== 'store' || !scene.cursor || paused) return undefined;
    const t = setTimeout(() => setBagAdded(true), Math.round((scene.cursor.clickAt + 120) / speed));
    return () => clearTimeout(t);
  }, [scene, speed, paused]);

  useEffect(() => {
    if (scene.type !== 'checkout') return undefined;
    setTypedName('');
    setTypedCity('');
    if (paused) return undefined;

    let idx = 0;
    const fullName = scene.customer || '';
    const fullCity = scene.city || '';
    const interval = setInterval(() => {
      idx += 1;
      setTypedName(fullName.slice(0, idx));
      if (idx > 4) setTypedCity(fullCity.slice(0, idx - 4));
      if (idx >= fullName.length + fullCity.length) clearInterval(interval);
    }, Math.round(55 / speed));

    return () => clearInterval(interval);
  }, [scene, speed, paused]);

  useEffect(() => {
    if (scene.type !== 'whatsapp-dual') return undefined;
    setVisibleMsgs(1);
    if (paused) return undefined;
    const total = scene.messages?.length || 1;
    const stepMs = Math.round(1150 / speed);
    const timers = [];
    for (let i = 2; i <= total; i += 1) {
      timers.push(setTimeout(() => setVisibleMsgs(i), (i - 1) * stepMs));
    }
    return () => timers.forEach(clearTimeout);
  }, [scene, speed, paused]);

  useEffect(() => {
    setRowSelected(false);
    if (scene.type !== 'ledger' || !scene.cursor || paused) return undefined;
    const t = setTimeout(() => setRowSelected(true), Math.round((scene.cursor.clickAt + 120) / speed));
    return () => clearTimeout(t);
  }, [scene, speed, paused]);

  if (scene.type === 'store-home') {
    const products = [
      {
        name: 'Brass Diya Trio',
        price: '₹899',
        img: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=400&q=80',
      },
      {
        name: 'Terracotta Planter',
        price: '₹1,299',
        img: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=400&q=80',
      },
      {
        name: 'Soy Candles (Set of 2)',
        price: '₹620',
        img: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=400&q=80',
      },
      {
        name: 'Stoneware Vase',
        price: '₹1,150',
        img: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=400&q=80',
      },
    ];
    return (
      <div className="animate-scene-enter h-[440px] bg-white flex flex-col overflow-hidden">
        <BrowserChrome url="nilaa.onveerha.com" rightLabel="Nilaa Living" />
        <div className="p-6 flex flex-col gap-5 flex-1 animate-camera-zoom">
          <div className="rounded-xl bg-[#FAF8F3] border border-[#FDF4DC] p-5 flex items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-[#111827]">
                Handmade for the homes you love.
              </h3>
              <div className="flex items-center gap-2 mt-3">
                <span className="px-4 py-1.5 rounded-full bg-[#09090B] text-white font-body text-xs font-semibold">
                  Shop all →
                </span>
                <span className="px-4 py-1.5 rounded-full bg-white border border-[#E5E7EB] text-[#111827] font-body text-xs">
                  Visit the store
                </span>
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80"
              alt="Nilaa Living home decor"
              className="hidden sm:block w-36 h-24 rounded-xl object-cover border border-[#FDF4DC]"
            />
          </div>

          <div>
            <span className="font-body text-xs font-semibold text-[#111827]">Bestsellers</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2.5">
              {products.map((p, idx) => (
                <div
                  key={p.name}
                  className={`rounded-xl p-2.5 border transition-all ${
                    idx === 0
                      ? 'bg-[#FAF8F3] border-[#09090B] shadow-sm'
                      : 'bg-white border-[#E5E7EB]'
                  }`}
                >
                  <img
                    src={p.img}
                    alt={p.name}
                    className="h-16 w-full rounded-lg object-cover mb-2 bg-[#F3F4F6]"
                  />
                  <p className="font-body text-xs font-semibold text-[#111827] truncate">{p.name}</p>
                  <p className="font-body text-[11px] text-[#6B7280]">{p.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (scene.type === 'bag') {
    return (
      <div className="animate-scene-enter h-[440px] bg-white flex flex-col overflow-hidden">
        <BrowserChrome url="nilaa.onveerha.com/bag" rightLabel="Bag (1)" />
        <div className="flex-1 p-8 flex items-center justify-center bg-[#FAF8F3] animate-camera-zoom">
          <div className="w-full max-w-2xl rounded-xl bg-white border border-[#E5E7EB] shadow-md p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-7 flex items-center gap-4">
              <img
                src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=300&q=80"
                alt={scene.product}
                className="w-16 h-16 rounded-lg object-cover border border-[#FDF4DC]"
              />
              <div>
                <p className="font-serif text-lg text-[#111827]">Your bag</p>
                <p className="font-body text-xs font-semibold text-[#111827] mt-1">{scene.product}</p>
                <p className="font-body text-xs text-[#6B7280]">{scene.price} · Qty 1</p>
              </div>
            </div>
            <div className="sm:col-span-5 rounded-xl bg-[#FAF8F3] border border-[#E5E7EB] p-4 flex flex-col gap-3">
              <div className="flex justify-between font-body text-xs font-semibold text-[#111827]">
                <span>Subtotal</span>
                <span>{scene.price}</span>
              </div>
              <span className="w-full py-2.5 rounded-full bg-[#09090B] text-white font-body text-xs font-semibold text-center">
                Checkout
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (scene.type === 'lockscreen') {
    const notifications = [
      { name: 'Vikram', text: 'Is it coming today?', time: 'now' },
      { name: 'Arisha', text: 'Any update on my order?', time: '2m' },
      { name: 'Rahul', text: 'Tracking link? Please reply', time: '5m' },
    ];
    return (
      <div className="animate-scene-enter h-[440px] bg-gradient-to-b from-[#09090B] to-[#09090B] flex items-center justify-center p-6">
        <div className="w-full max-w-[290px] rounded-3xl bg-[#0F0E17] border-[4px] border-[#3B2667] p-5 text-white shadow-2xl flex flex-col items-center gap-3 relative overflow-hidden">
          <div className="flex items-center gap-1.5 text-[#F2C879]">
            <Bell className="w-3.5 h-3.5 animate-bounce" />
            <span className="font-body text-[11px]">Tuesday, 5 November</span>
          </div>
          <span className="font-display text-5xl font-semibold tracking-tight">9:41</span>
          <div className="w-full flex flex-col gap-2 mt-2">
            {notifications.map((n, idx) => (
              <div
                key={n.name}
                style={{ animationDelay: `${idx * 220}ms` }}
                className="animate-msg-pop rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-2 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-[#22C55E] shrink-0" />
                  <div>
                    <p className="font-semibold text-white">{n.name}</p>
                    <p className="text-[#E0E7FF] text-[11px]">{n.text}</p>
                  </div>
                </div>
                <span className="font-body text-[10px] text-[#F2C879]">{n.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (scene.type === 'review-card') {
    return (
      <div className="animate-scene-enter h-[440px] bg-[#FAF8F3] p-6 md:p-10 flex items-center justify-center">
        <div className="w-full max-w-2xl rounded-2xl bg-white border border-[#E5E7EB] shadow-lg p-7 flex flex-col gap-4 animate-camera-zoom">
          <div className="flex items-center justify-between">
            <span className="font-body text-xs font-semibold text-[#09090B] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Google Business Profile
            </span>
            <span className="px-3 py-1 rounded-full bg-[#DCFCE7] text-[#16A34A] font-body text-[11px] font-semibold">
              Posted ★ 5.0
            </span>
          </div>
          <div className="flex items-center gap-1 text-[#F59E0B]">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} className="w-5 h-5 fill-[#F59E0B]" />
            ))}
          </div>
          <p className="font-serif text-xl text-[#111827]">
            &ldquo;Beautiful planters, packed with care. Arrived on time too!&rdquo;
          </p>
          <div className="p-3.5 rounded-xl bg-[#FDF4DC] border border-[#FDF4DC] text-xs text-[#374151]">
            <span className="font-semibold text-[#09090B] flex items-center gap-1 mb-1">
              <Bot className="w-3.5 h-3.5" /> Veerha AI reply:
            </span>
            Thank you so much, Priya! So glad the planters reached safely.
          </div>
        </div>
      </div>
    );
  }

  if (scene.type === 'interstitial') {
    const isDawn = scene.theme === 'dawn';
    return (
      <div
        className={`animate-scene-enter h-[440px] flex flex-col items-center justify-center text-center px-8 ${
          isDawn
            ? 'bg-gradient-to-b from-[#FDE68A] via-[#FDBA74] to-[#FB923C] text-[#111827]'
            : 'bg-[#0F0E17] text-white'
        }`}
      >
        <p className="font-serif text-4xl md:text-5xl font-normal tracking-tight">{scene.title}</p>
        {scene.subtitle && (
          <p
            className={`font-serif italic text-3xl md:text-4xl mt-2 ${
              isDawn ? 'text-[#09090B]' : 'text-[#E8B94F]'
            }`}
          >
            {scene.subtitle}
          </p>
        )}
      </div>
    );
  }

  if (scene.type === 'finale') {
    return (
      <div className="animate-scene-enter h-[440px] bg-gradient-to-br from-[#09090B] via-[#261152] to-[#3A1B7A] text-white flex flex-col items-center justify-center text-center px-8 gap-4">
        <div className="w-16 h-16 rounded-full bg-white/10 border border-[#E8B94F]/40 flex items-center justify-center animate-pulse">
          <Sparkles className="w-8 h-8 text-[#F2C879]" />
        </div>
        <span className="font-body text-xs tracking-[0.2em] text-[#F2C879]">VEERHA</span>
        <p className="font-serif text-3xl md:text-4xl">{scene.title}</p>
      </div>
    );
  }

  if (scene.type === 'day-tracker') {
    const pctLeft = Math.max(8, Math.round(100 - ((dayCount - 1) / 44) * 90));
    return (
      <div className="animate-scene-enter h-[440px] bg-white p-8 md:p-12 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <p className="font-serif text-4xl md:text-5xl text-[#111827] tabular-nums">
            Day {dayCount}
          </p>
          <span className="font-body text-xs text-[#D99500]">nilaa.onveerha.com</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
          <div className="sm:col-span-7 rounded-xl bg-[#FAF8F3] border border-[#E5E7EB] p-6 flex flex-col gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-[#FDF4DC] flex items-center justify-center">
                <Sprout className="w-6 h-6 text-[#09090B]" />
              </div>
              <div>
                <p className="font-body font-semibold text-lg text-[#111827]">{scene.product}</p>
                <p className="font-body text-xs text-[#6B7280]">Dev Malhotra · 45-day cycle</p>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between font-body text-xs">
                <span className="text-[#6B7280]">Potting mix left</span>
                <span className={pctLeft <= 20 ? 'text-[#DC2626] font-semibold' : 'text-[#16A34A]'}>
                  {pctLeft}%
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-[#E5E7EB] overflow-hidden">
                <div
                  className={`h-full transition-all duration-150 ${
                    pctLeft <= 20 ? 'bg-[#DC2626]' : 'bg-[#16A34A]'
                  }`}
                  style={{ width: `${pctLeft}%` }}
                />
              </div>
            </div>
          </div>

          <div className="sm:col-span-5 flex flex-col items-center justify-center gap-2">
            <div className="w-28 h-28 rounded-full bg-[#FDF4DC] border border-[#F2C879] flex items-center justify-center">
              <Sprout
                className="w-12 h-12 text-[#09090B] transition-transform duration-300"
                style={{ transform: `scale(${0.85 + (dayCount / 45) * 0.35})` }}
              />
            </div>
            <span className="font-body text-xs text-[#6B7280]">
              {dayCount >= 40 ? 'Time to check in' : 'Growing'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (scene.type === 'channels-intro') {
    const badges = ['Instagram', 'Meta', 'Google', 'Messenger', 'WhatsApp', 'Gmail'];
    return (
      <div className="animate-scene-enter h-[440px] bg-[#0F0E17] text-white flex flex-col items-center justify-center text-center px-8 gap-6">
        <p className="font-serif text-3xl md:text-5xl">{scene.title}</p>
        <div className="flex flex-wrap items-center justify-center gap-3 max-w-lg">
          {badges.map((b, idx) => (
            <span
              key={b}
              style={{ animationDelay: `${idx * 120}ms` }}
              className="animate-msg-pop px-4 py-2 rounded-xl bg-white text-[#111827] font-body text-xs font-semibold shadow-md"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (scene.type === 'integrations-hub') {
    const iconBadge = (name) => {
      switch (name) {
        case 'WhatsApp':
          return <span className="w-7 h-7 rounded-lg bg-[#25D366]/15 text-[#16A34A] flex items-center justify-center"><MessageCircle className="w-4 h-4" /></span>;
        case 'Instagram':
          return <span className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center text-xs font-bold">IG</span>;
        case 'Messenger':
          return <span className="w-7 h-7 rounded-lg bg-[#0084FF]/15 text-[#0084FF] flex items-center justify-center text-xs font-bold">M</span>;
        case 'Website chat':
          return <span className="w-7 h-7 rounded-lg bg-[#FDF4DC] text-[#09090B] flex items-center justify-center"><Sparkles className="w-4 h-4" /></span>;
        case 'Meta Lead Ads':
          return <span className="w-7 h-7 rounded-lg bg-[#09090B]/15 text-[#09090B] flex items-center justify-center font-bold text-sm">∞</span>;
        case 'Google Business':
          return <span className="w-7 h-7 rounded-lg bg-[#4285F4]/15 text-[#4285F4] flex items-center justify-center font-bold text-sm">G</span>;
        case 'Gmail & Outlook':
          return <span className="w-7 h-7 rounded-lg bg-[#EA4335]/15 text-[#EA4335] flex items-center justify-center font-bold text-xs">M</span>;
        default:
          return <span className="w-7 h-7 rounded-lg bg-[#072654]/10 text-[#072654] flex items-center justify-center font-bold text-xs">₹</span>;
      }
    };

    return (
      <div className="animate-scene-enter h-[440px] bg-white p-6 md:p-10 flex items-center justify-center relative overflow-hidden">
        <div className="w-full max-w-4xl relative flex items-center justify-between gap-4">
          {/* Curved Bezier Connector Lines + Animated Flowing Dots */}
          <svg
            className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 800 320"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Left 4 curves */}
            <path id="hubL1" d="M210 38 C310 38, 300 160, 360 160" stroke="#F2C879" strokeWidth="1.75" />
            <path id="hubL2" d="M210 118 C295 118, 305 160, 360 160" stroke="#F2C879" strokeWidth="1.75" />
            <path id="hubL3" d="M210 202 C295 202, 305 160, 360 160" stroke="#F2C879" strokeWidth="1.75" />
            <path id="hubL4" d="M210 282 C310 282, 300 160, 360 160" stroke="#F2C879" strokeWidth="1.75" />
            {/* Right 4 curves */}
            <path id="hubR1" d="M440 160 C500 160, 490 38, 590 38" stroke="#F2C879" strokeWidth="1.75" />
            <path id="hubR2" d="M440 160 C495 160, 505 118, 590 118" stroke="#F2C879" strokeWidth="1.75" />
            <path id="hubR3" d="M440 160 C495 160, 505 202, 590 202" stroke="#F2C879" strokeWidth="1.75" />
            <path id="hubR4" d="M440 160 C500 160, 490 282, 590 282" stroke="#F2C879" strokeWidth="1.75" />

            {/* Animated Signal Pulses */}
            <circle r="4.5" fill="#F4A900">
              <animateMotion dur="1.8s" repeatCount="indefinite"><mpath href="#hubL4" /></animateMotion>
            </circle>
            <circle r="4" fill="#22C55E">
              <animateMotion dur="2.1s" repeatCount="indefinite"><mpath href="#hubL1" /></animateMotion>
            </circle>
            <circle r="4" fill="#09090B">
              <animateMotion dur="2s" repeatCount="indefinite"><mpath href="#hubR2" /></animateMotion>
            </circle>
          </svg>

          {/* Left 4 Channels */}
          <div className="w-52 flex flex-col gap-4 relative z-10">
            {scene.leftChannels.map((ch) => (
              <div
                key={ch}
                className="px-4 py-3 rounded-xl bg-white border border-[#E5E7EB] font-body text-xs font-semibold text-[#111827] shadow-sm flex items-center gap-3"
              >
                {iconBadge(ch)}
                <span>{ch}</span>
              </div>
            ))}
          </div>

          {/* Center Jet-Black VEERHA Hub */}
          <div className="relative z-10 w-24 h-24 rounded-2xl bg-[#0A0A0A] text-white flex flex-col items-center justify-center shadow-2xl border border-[#F4A900]/60">
            <Sparkles className="w-7 h-7 text-[#F4A900] mb-1 animate-pulse" />
            <span className="font-body text-[11px] font-bold tracking-widest">VEERHA</span>
          </div>

          {/* Right 4 Channels */}
          <div className="w-52 flex flex-col gap-4 relative z-10">
            {scene.rightChannels.map((ch) => (
              <div
                key={ch}
                className="px-4 py-3 rounded-xl bg-white border border-[#E5E7EB] font-body text-xs font-semibold text-[#111827] shadow-sm flex items-center gap-3"
              >
                {iconBadge(ch)}
                <span>{ch}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (scene.type === 'store') {
    const isNight = scene.theme === 'night';
    const productImg = isNight
      ? 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=500&q=80'
      : 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=500&q=80';
    return (
      <div
        className={`animate-scene-enter h-[440px] flex flex-col overflow-hidden ${
          isNight ? 'bg-[#0A0A0A] text-white' : 'bg-white text-[#111827]'
        }`}
      >
        <BrowserChrome url="nilaa.onveerha.com" rightLabel={`Bag (${bagAdded ? 1 : 0})`} />
        <div className="flex-1 p-6 md:p-8 flex items-center justify-center animate-camera-zoom">
          <div className="w-full max-w-2xl rounded-xl bg-white text-[#111827] border border-[#E5E7EB] shadow-lg overflow-hidden grid grid-cols-1 sm:grid-cols-12">
            <div className="sm:col-span-5 bg-[#FAF8F3] relative overflow-hidden border-b sm:border-b-0 sm:border-r border-[#E5E7EB] min-h-[210px]">
              <img src={productImg} alt={scene.product} className="w-full h-full object-cover" />
              <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/90 font-body text-[10px] text-[#374151]">
                {scene.tag}
              </span>
            </div>
            <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="font-body text-[11px] text-[#6B7280]">Nilaa Living · Festive</span>
                <h3 className="font-serif text-2xl text-[#111827]">{scene.product}</h3>
                <p className="font-body text-xl font-bold text-[#111827]">{scene.price}</p>
                <p className="font-body text-xs text-[#6B7280]">{scene.detail}</p>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <span
                  className={`px-6 py-2.5 rounded-lg font-body text-xs font-semibold transition-all duration-200 ${
                    bagAdded ? 'bg-[#16A34A] text-white scale-105' : 'bg-[#09090B] text-white'
                  }`}
                >
                  {bagAdded ? '✓ Added' : 'Add to bag'}
                </span>
                <span className="font-body text-xs text-[#6B7280]">Ask about this on WhatsApp</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (scene.type === 'checkout') {
    return (
      <div className="animate-scene-enter h-[440px] bg-white flex flex-col overflow-hidden">
        <BrowserChrome url="nilaa.onveerha.com/checkout" />
        <div className="flex-1 p-6 md:p-8 flex items-center justify-center bg-[#FAF8F3] animate-camera-zoom">
          <div className="w-full max-w-2xl rounded-xl bg-white border border-[#E5E7EB] shadow-md p-6 grid grid-cols-1 sm:grid-cols-12 gap-6">
            <div className="sm:col-span-7 flex flex-col gap-3">
              <span className="font-body text-xs font-semibold text-[#111827]">Your details</span>
              <div className="p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
                <span className="block font-body text-[10px] text-[#6B7280]">Full name</span>
                <span className="font-body text-xs font-medium text-[#111827]">
                  {typedName}
                  <span className="animate-pulse text-[#09090B]">|</span>
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
                <span className="block font-body text-[10px] text-[#6B7280]">City</span>
                <span className="font-body text-xs font-medium text-[#111827]">
                  {typedCity || '…'}
                </span>
              </div>
            </div>
            <div className="sm:col-span-5 rounded-xl bg-[#FAF8F3] border border-[#E5E7EB] p-4 flex flex-col justify-between gap-4">
              <div>
                <span className="font-body text-[11px] text-[#6B7280]">Your order</span>
                <p className="font-body text-xs font-semibold text-[#111827] mt-1">
                  {scene.product}
                </p>
                <p className="font-body text-2xl font-bold text-[#111827] mt-2">{scene.price}</p>
              </div>
              <span className="w-full py-2.5 rounded-lg bg-[#09090B] text-white font-body text-xs font-semibold text-center animate-pulse">
                Pay {scene.price}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (scene.type === 'paid') {
    const isDawn = scene.theme === 'dawn';
    return (
      <div
        className={`animate-scene-enter h-[440px] flex flex-col items-center justify-center text-center px-8 gap-3 ${
          isDawn
            ? 'bg-gradient-to-b from-[#FAF8F3] via-[#FDE68A]/60 to-[#FDBA74]/70 text-[#111827]'
            : 'bg-white text-[#111827]'
        }`}
      >
        <span className="w-12 h-12 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7" />
        </span>
        <p className="font-serif text-4xl md:text-5xl text-[#111827]">{scene.amount}</p>
        <p className="font-serif text-xl text-[#4B5563]">
          {scene.title} <span className="text-[#09090B] italic">{scene.subtitle}</span>
        </p>
      </div>
    );
  }

  if (scene.type === 'ledger') {
    return (
      <div className="animate-scene-enter h-[440px] bg-[#FAF8F3] p-6 md:p-10 flex items-center justify-center">
        <div className="w-full max-w-3xl rounded-xl bg-white border border-[#E5E7EB] shadow-lg overflow-hidden">
          <div className="px-5 py-3 bg-[#F9FAFB] border-b border-[#E5E7EB] flex items-center justify-between">
            <span className="font-body text-xs text-[#6B7280]">ORDERS · VEERHA</span>
            <span
              className={`px-3.5 py-1 rounded-full font-body text-xs font-semibold transition-all duration-300 ${
                rowSelected
                  ? 'bg-[#09090B] text-white scale-105 shadow-md'
                  : 'bg-[#FDF4DC] text-[#09090B]'
              }`}
            >
              {scene.badge} {scene.amount}
            </span>
          </div>
          <div className="divide-y divide-[#E5E7EB]">
            {scene.rows.map((row) => {
              const isHit = row.id === scene.highlightId;
              return (
                <div
                  key={row.id}
                  className={`px-5 py-4 grid grid-cols-4 items-center text-xs transition-colors duration-300 ${
                    isHit
                      ? rowSelected
                        ? 'bg-[#FDF4DC] font-semibold'
                        : 'bg-[#FDF4DC] font-semibold'
                      : 'bg-white'
                  }`}
                >
                  <span className="font-body text-[#111827]">{row.id}</span>
                  <span className="font-body text-[#111827]">{row.customer}</span>
                  <span className="font-body text-[#09090B]">{row.status}</span>
                  <span className="font-body text-[#111827] text-right tabular-nums">
                    {row.total}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Phone Frame with real-time live product GIF-motion banner + animated typing dots
  const shownMessages = scene.messages.slice(0, visibleMsgs);
  const isTyping = visibleMsgs < scene.messages.length;

  return (
    <div className="animate-scene-enter min-h-[440px] p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start bg-[#FAF8F3] text-[#111827]">
      <div className="lg:col-span-5 flex flex-col gap-2 items-center">
        <span className="font-body text-xs font-semibold text-[#09090B]">
          What {scene.customerName} sees
        </span>
        <div className="w-full max-w-[300px] rounded-2xl bg-white border-[4px] border-[#111827] overflow-hidden shadow-lg">
          <div className="bg-[#075E54] px-3.5 py-2.5 flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-white text-[#075E54] font-bold text-xs flex items-center justify-center">
                NL
              </div>
              <div>
                <p className="font-body text-xs font-semibold leading-tight flex items-center gap-1">
                  {scene.storeName}
                  <Verified className="w-3.5 h-3.5 text-emerald-300" />
                </p>
                <p className="font-body text-[10px] text-emerald-200">
                  {isTyping ? 'typing…' : 'online'}
                </p>
              </div>
            </div>
          </div>

          {/* Live animated product preview strip inside Phone Frame */}
          <div className="relative h-14 overflow-hidden border-b border-[#D1D5DB]">
            <img
              src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=400&q=80"
              alt="Live product preview"
              className="w-full h-full object-cover animate-camera-zoom"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/75 to-transparent flex items-center px-3">
              <span className="font-body text-[10px] text-white font-medium">
                Live Cart · Instant WhatsApp Checkout
              </span>
            </div>
          </div>

          <div className="p-3 flex flex-col gap-2 min-h-[210px] bg-[#ECE5DD]">
            {shownMessages.map((msg, idx) => {
              const isCustomer = msg.sender === 'customer';
              return (
                <div
                  key={idx}
                  className={`animate-msg-pop max-w-[88%] rounded-lg px-3 py-2 text-[11px] leading-relaxed shadow-sm ${
                    isCustomer ? 'self-end bg-[#DCF8C6] text-[#111827]' : 'self-start bg-white text-[#111827]'
                  }`}
                >
                  <p className="font-body">{msg.text}</p>
                </div>
              );
            })}
            {isTyping && (
              <div className="self-start rounded-lg bg-white px-3 py-2 flex items-center gap-1 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6B7280] animate-bounce" />
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#6B7280] animate-bounce"
                  style={{ animationDelay: '150ms' }}
                />
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#6B7280] animate-bounce"
                  style={{ animationDelay: '300ms' }}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 flex flex-col gap-2">
        <span className="font-body text-xs font-semibold text-[#09090B] text-center">
          What your team sees
        </span>
        <div className="rounded-xl bg-white border border-[#E5E7EB] shadow-sm overflow-hidden">
          <div className="px-4 py-2.5 bg-[#FDF4DC] border-b border-[#E5E7EB] flex items-center justify-between gap-2">
            <span className="font-body text-xs text-[#09090B] flex items-center gap-1.5">
              <Bot className="w-3.5 h-3.5 shrink-0" />
              {scene.inboxNote}
            </span>
          </div>
          <div className="p-4 flex flex-col gap-3 min-h-[275px]">
            {shownMessages.map((msg, idx) => {
              const isCustomer = msg.sender === 'customer';
              return (
                <div
                  key={idx}
                  className={`animate-msg-pop max-w-[80%] rounded-xl px-3.5 py-2.5 text-xs ${
                    isCustomer
                      ? 'self-start bg-[#F9FAFB] border border-[#E5E7EB] text-[#111827]'
                      : 'self-end bg-[#09090B] text-white'
                  }`}
                >
                  <p className="font-body">{msg.text}</p>
                  <span
                    className={`block text-[10px] font-body mt-1 ${
                      isCustomer ? 'text-[#6B7280]' : 'text-[#E0E7FF]'
                    }`}
                  >
                    {isCustomer ? scene.customerName : 'Veerha'} · {msg.time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CommerceDemoStage() {
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [paused, setPaused] = useState(false);

  const activeReel = COMMERCE_REELS[activeReelIdx];
  const activeScene = activeReel.scenes[sceneIdx] || activeReel.scenes[0];
  const progressPct = ((sceneIdx + 1) / activeReel.scenes.length) * 100;

  useEffect(() => {
    if (paused) return undefined;
    const duration = Math.round(activeScene.duration / speed);
    const timer = setTimeout(() => {
      if (sceneIdx + 1 < activeReel.scenes.length) {
        setSceneIdx((prev) => prev + 1);
      } else {
        setSceneIdx(0);
        setActiveReelIdx((prev) => (prev + 1) % COMMERCE_REELS.length);
      }
    }, duration);
    return () => clearTimeout(timer);
  }, [activeReelIdx, sceneIdx, speed, paused, activeScene.duration, activeReel.scenes.length]);

  function handleSelectReel(index) {
    setActiveReelIdx(index);
    setSceneIdx(0);
    setPaused(false);
  }

  const ActiveTabIcon = REEL_TAB_ICONS[activeReel.id] || ShoppingCart;

  return (
    <section
      id="commerce-demo"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAF8F2] via-[#FFFFFF] to-[#FAF3E1] border-b border-[#E6E2D8] py-12 sm:py-16"
    >
      {/* Subtle Flowing Amber & Champagne Waves */}
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M-40 520 C 180 450, 320 620, 480 740 L -40 740 Z"
          fill="#F2C879"
          fillOpacity="0.28"
        />
        <path
          d="M1480 420 C 1220 480, 1140 640, 1020 740 L 1480 740 Z"
          fill="#F4A900"
          fillOpacity="0.16"
        />
      </svg>

      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 flex flex-col gap-7 sm:gap-8">
        {/* Header with Pill Badge, Times New Roman Headline & Underline */}
        <div className="text-center flex flex-col items-center gap-3">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FDF4DC] border border-[#F2C879] shadow-sm font-body text-xs font-bold text-[#0A0A0A]">
            <span className="w-4 h-4 rounded-full bg-[#F4A900] text-[#0A0A0A] flex items-center justify-center">
              <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
            </span>
            <span>See VEERHA in Action</span>
          </span>

          <h2 className="font-serif text-3xl sm:text-[42px] lg:text-[46px] font-bold leading-[1.12] text-[#0A0A0A] tracking-tight">
            Watch VEERHA keep{' '}
            <span className="relative inline-block italic text-[#D99500]">
              every sale moving.
              <svg
                viewBox="0 0 280 14"
                className="absolute left-0 -bottom-1 w-full h-2.5 text-[#F4A900]"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 10C85 3 195 2 278 6"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="font-body text-xs sm:text-sm text-[#4B4B48] max-w-xl">
            Customer questions, carts and orders handled in the chats your shoppers already use.
          </p>
        </div>

        {/* 5-Tab Bar with Icons + Progress Underline */}
        <div className="max-w-5xl mx-auto w-full border-b border-[#E6E2D8]">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3 items-center pb-3">
            {COMMERCE_REELS.map((reel, idx) => {
              const isActive = idx === activeReelIdx;
              const TabIcon = REEL_TAB_ICONS[reel.id] || ShoppingCart;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => handleSelectReel(idx)}
                  className={`relative group flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-[5px] outline-none focus:outline-none focus-visible:outline-none font-body text-xs sm:text-[13px] transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-[#F4A900] to-[#D99500] text-[#0A0A0A] font-bold shadow-[0_8px_20px_-6px_rgba(244,169,0,0.45)]'
                      : 'text-[#0A0A0A] font-semibold hover:bg-[#FDF4DC]/70'
                  }`}
                >
                  <TabIcon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-[#0A0A0A]' : 'text-[#D99500]'
                    }`}
                    strokeWidth={2.1}
                  />
                  <span>{reel.label}</span>
                  {/* Active Bottom Progress Bar aligned cleanly on border track */}
                  <span className="hidden md:block absolute left-2 right-2 -bottom-[13px] h-[2.5px] rounded-full overflow-hidden">
                    <span
                      className="block h-full bg-[#F4A900] transition-all duration-500"
                      style={{ width: isActive ? `${progressPct}%` : '0%' }}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Framed Demo Stage — keeps exact existing animated video/reels inside */}
        <div className="max-w-5xl mx-auto w-full relative rounded-3xl border-[6px] border-[#FDF4DC] bg-white overflow-hidden shadow-[0_28px_70px_-18px_rgba(10,10,10,0.16)]">
          <div className="relative">
            <SceneRenderer
              key={`${activeReel.id}-${sceneIdx}`}
              scene={activeScene}
              speed={speed}
              paused={paused}
            />
            {activeScene.cursor && (
              <StageCursor
                key={`cursor-${activeReel.id}-${sceneIdx}`}
                cursor={activeScene.cursor}
                speed={speed}
                paused={paused}
              />
            )}

            <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
              <span className="px-5 py-2 rounded-xl bg-[#0A0A0A]/95 text-[#FAF8F2] font-body text-xs md:text-sm font-medium shadow-lg whitespace-nowrap">
                {activeScene.caption}
              </span>
            </div>

            <div className="absolute bottom-4 right-4 z-20 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/95 border border-[#E6E2D8] font-body text-[11px] font-medium text-[#0A0A0A] shadow-sm hover:border-[#F4A900] transition-colors"
              >
                {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                {paused ? 'Play' : 'Pause'}
              </button>
              <button
                type="button"
                onClick={() => setSpeed((s) => (s === 1 ? 2 : 1))}
                className="px-3 py-1 rounded-full bg-white/95 border border-[#E6E2D8] font-body text-[11px] font-bold text-[#0A0A0A] shadow-sm hover:border-[#F4A900] transition-colors"
              >
                {speed}x
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Sub-caption Capsule Strip matching reference layout */}
        <div className="max-w-4xl mx-auto w-full rounded-2xl sm:rounded-full bg-[#FDF4DC]/80 border border-[#F2C879] px-5 sm:px-7 py-3.5 shadow-sm flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
          <div className="flex items-center gap-2.5 shrink-0">
            <ActiveTabIcon className="w-5 h-5 text-[#D99500]" strokeWidth={2.1} />
            <p className="font-serif text-lg sm:text-xl font-bold text-[#0A0A0A] whitespace-nowrap">
              {activeReel.subHeading}
            </p>
          </div>
          <span className="hidden sm:block w-px h-7 bg-[#E2D3AA]" aria-hidden="true" />
          <p className="font-body text-xs sm:text-[13px] leading-snug text-[#4B4B48] text-center sm:text-left">
            {activeReel.subCopy}
          </p>
        </div>
      </div>
    </section>
  );
}
