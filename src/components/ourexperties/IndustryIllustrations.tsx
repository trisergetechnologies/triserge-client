import type { ReactNode } from "react";

type IllustrationProps = {
  className?: string;
};

const TEAL = "#14b8a6";
const CYAN = "#06b6d4";
const VIOLET = "#8b5cf6";
const YELLOW = "#fbbf24";
const INK = "#111827";
const LINE = "#e2e8f0";
const MUTED = "#cbd5e1";

function Frame({ id, className, children }: IllustrationProps & { id: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 280 170" className={className} aria-hidden="true" focusable="false" fill="none">
      <defs>
        <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#0f172a" floodOpacity="0.1" />
        </filter>
        <linearGradient id={`${id}-teal`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2dd4bf" />
          <stop offset="100%" stopColor="#0891b2" />
        </linearGradient>
        <linearGradient id={`${id}-violet`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
        <linearGradient id={`${id}-yellow`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      {children}
    </svg>
  );
}

function Panel({ id, x, y, w, h, r = 10 }: { id: string; x: number; y: number; w: number; h: number; r?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill="#ffffff" stroke={LINE} filter={`url(#${id}-shadow)`} />;
}

export function EducationIllustration({ className }: IllustrationProps) {
  const id = "ind-edu";
  return (
    <Frame id={id} className={className}>
      <Panel id={id} x={34} y={18} w={150} h={118} />
      <rect x="46" y="30" width="126" height="52" rx="7" fill={`url(#${id}-teal)`} />
      <circle cx="109" cy="56" r="13" fill="#ffffff" fillOpacity="0.92" />
      <path d="M105 50 L116 56 L105 62 Z" fill="#0f766e" />
      <rect x="46" y="92" width="80" height="6" rx="3" fill={INK} fillOpacity="0.8" />
      <rect x="46" y="104" width="110" height="5" rx="2.5" fill={MUTED} />
      <rect x="46" y="118" width="126" height="6" rx="3" fill={LINE} />
      <rect x="46" y="118" width="82" height="6" rx="3" fill={TEAL} />
      <Panel id={id} x={166} y={44} w={84} h={36} r={9} />
      <rect x="174" y="52" width="20" height="20" rx="6" fill={`url(#${id}-yellow)`} />
      <path d="M179 62 L183 66 L190 58" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="200" y="55" width="40" height="5" rx="2.5" fill={INK} fillOpacity="0.7" />
      <rect x="200" y="65" width="28" height="4" rx="2" fill={MUTED} />
      <Panel id={id} x={166} y={88} w={84} h={36} r={9} />
      <rect x="174" y="96" width="20" height="20" rx="6" fill={INK} />
      <path d="M179 101 H189 M179 106 H189 M179 111 H185" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="200" y="99" width="36" height="5" rx="2.5" fill={INK} fillOpacity="0.7" />
      <rect x="200" y="109" width="24" height="4" rx="2" fill={MUTED} />
      <g transform="translate(22 128)">
        <path d="M0 6 C10 0 20 0 28 6 V28 C20 22 10 22 0 28 Z" fill={VIOLET} />
        <path d="M56 6 C46 0 36 0 28 6 V28 C36 22 46 22 56 28 Z" fill="#c4b5fd" />
      </g>
    </Frame>
  );
}

export function RetailIllustration({ className }: IllustrationProps) {
  const id = "ind-retail";
  return (
    <Frame id={id} className={className}>
      <Panel id={id} x={30} y={20} w={160} h={126} />
      <rect x="42" y="32" width="90" height="10" rx="5" fill="#f1f5f9" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${42 + i * 47} 52)`}>
          <rect width="42" height="80" rx="7" fill="#f8fafc" stroke={LINE} />
          <rect x="5" y="5" width="32" height="34" rx="5" fill={[`url(#${id}-yellow)`, `url(#${id}-teal)`, `url(#${id}-violet)`][i]} />
          {i === 0 && <path d="M14 20 H28 L27 32 H15 Z M17 20 V17 C17 13 25 13 25 17 V20" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />}
          {i === 1 && <circle cx="21" cy="22" r="8" fill="#ffffff" fillOpacity="0.85" />}
          {i === 2 && <path d="M13 18 L18 13 H24 L29 18 L26 21 V31 H16 V21 Z" fill="#ffffff" fillOpacity="0.9" />}
          <rect x="6" y="47" width="26" height="4" rx="2" fill={INK} fillOpacity="0.7" />
          <rect x="6" y="56" width="16" height="4" rx="2" fill={MUTED} />
          <rect x="6" y="66" width="30" height="7" rx="3.5" fill={INK} />
        </g>
      ))}
      <Panel id={id} x={176} y={40} w={78} h={92} />
      <rect x="186" y="50" width="22" height="22" rx="6" fill={`url(#${id}-yellow)`} />
      <path d="M191 56 H194 L196 64 H203 L205 58 H195" stroke={INK} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="197" cy="67" r="1.3" fill={INK} />
      <circle cx="202" cy="67" r="1.3" fill={INK} />
      <rect x="214" y="55" width="30" height="5" rx="2.5" fill={INK} fillOpacity="0.75" />
      <rect x="214" y="64" width="20" height="4" rx="2" fill={MUTED} />
      <path d="M186 82 H244" stroke={LINE} />
      <rect x="186" y="90" width="34" height="4" rx="2" fill={MUTED} />
      <rect x="230" y="90" width="14" height="4" rx="2" fill={INK} fillOpacity="0.6" />
      <rect x="186" y="100" width="26" height="4" rx="2" fill={MUTED} />
      <rect x="232" y="100" width="12" height="4" rx="2" fill={INK} fillOpacity="0.6" />
      <rect x="186" y="112" width="58" height="11" rx="5.5" fill={TEAL} />
    </Frame>
  );
}

export function OnDemandIllustration({ className }: IllustrationProps) {
  const id = "ind-demand";
  return (
    <Frame id={id} className={className}>
      <Panel id={id} x={28} y={22} w={150} h={120} />
      <rect x="38" y="32" width="130" height="70" rx="7" fill="#ecfeff" />
      <path d="M38 58 H168 M38 82 H168 M70 32 V102 M112 32 V102 M146 32 V102" stroke="#cffafe" strokeWidth="5" />
      <path d="M58 88 C80 88 82 56 108 56 S132 70 146 50" stroke={CYAN} strokeWidth="2.5" strokeDasharray="5 4" strokeLinecap="round" />
      <circle cx="58" cy="88" r="6" fill={INK} stroke="#ffffff" strokeWidth="2" />
      <path d="M146 56 C146 56 136 45 136 38 A10 10 0 0 1 156 38 C156 45 146 56 146 56 Z" fill={YELLOW} stroke={INK} strokeWidth="1.4" />
      <circle cx="146" cy="38" r="3.5" fill={INK} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={38 + i * 34} y="112" width="28" height="18" rx="6" fill={i === 1 ? INK : "#f1f5f9"} />
      ))}
      <rect x="80" y="119" width="12" height="4" rx="2" fill="#ffffff" />
      <Panel id={id} x={164} y={46} w={92} h={70} />
      <circle cx="186" cy="68" r="12" fill={`url(#${id}-violet)`} />
      <circle cx="186" cy="65" r="4" fill="#ffffff" />
      <path d="M179 75 C181 70 191 70 193 75" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <rect x="204" y="61" width="40" height="5" rx="2.5" fill={INK} fillOpacity="0.75" />
      <rect x="204" y="71" width="26" height="4" rx="2" fill={MUTED} />
      <circle cx="240" cy="56" r="4" fill={TEAL} stroke="#ffffff" strokeWidth="1.5" />
      <rect x="174" y="92" width="72" height="13" rx="6.5" fill={`url(#${id}-teal)`} />
      <rect x="196" y="97" width="28" height="3" rx="1.5" fill="#ffffff" />
    </Frame>
  );
}

export function StartupIllustration({ className }: IllustrationProps) {
  const id = "ind-saas";
  const nodes = [
    { x: 52, y: 42, c: TEAL },
    { x: 228, y: 42, c: VIOLET },
    { x: 52, y: 128, c: YELLOW },
    { x: 228, y: 128, c: CYAN },
  ];
  return (
    <Frame id={id} className={className}>
      {nodes.map((n) => (
        <path key={`l${n.x}${n.y}`} d={`M140 85 L${n.x} ${n.y}`} stroke={MUTED} strokeWidth="1.8" strokeDasharray="4 4" />
      ))}
      {nodes.map((n) => (
        <g key={`n${n.x}${n.y}`}>
          <circle cx={n.x} cy={n.y} r="20" fill="#ffffff" stroke={LINE} filter={`url(#${id}-shadow)`} />
          <rect x={n.x - 8} y={n.y - 8} width="16" height="16" rx="5" fill={n.c} />
        </g>
      ))}
      <Panel id={id} x={86} y={40} w={108} h={90} r={12} />
      <rect x="98" y="52" width="40" height="6" rx="3" fill={INK} fillOpacity="0.8" />
      <rect x="164" y="51" width="18" height="8" rx="4" fill={YELLOW} />
      <path d="M98 116 L118 102 L134 108 L154 86 L182 72 V118 H98 Z" fill={VIOLET} fillOpacity="0.12" />
      <path d="M98 116 L118 102 L134 108 L154 86 L182 72" stroke={VIOLET} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="182" cy="72" r="4" fill={VIOLET} stroke="#ffffff" strokeWidth="1.5" />
    </Frame>
  );
}

export function ProfessionalIllustration({ className }: IllustrationProps) {
  const id = "ind-pro";
  return (
    <Frame id={id} className={className}>
      <Panel id={id} x={28} y={24} w={140} h={118} />
      <rect x="28" y="24" width="140" height="22" rx="10" fill={INK} />
      <rect x="28" y="36" width="140" height="10" fill={INK} />
      <circle cx="41" cy="35" r="3" fill={TEAL} />
      <rect x="50" y="33" width="40" height="4" rx="2" fill="#ffffff" fillOpacity="0.6" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(40 ${58 + i * 26})`}>
          <rect width="16" height="16" rx="5" fill={i < 2 ? TEAL : "#f1f5f9"} stroke={i < 2 ? TEAL : MUTED} />
          {i < 2 && <path d="M4 8 L7 11 L12 5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />}
          <rect x="24" y="2" width={70 - i * 10} height="5" rx="2.5" fill={INK} fillOpacity="0.7" />
          <rect x="24" y="11" width="44" height="4" rx="2" fill={MUTED} />
        </g>
      ))}
      <path d="M168 83 H186" stroke={MUTED} strokeWidth="2" strokeDasharray="3 3" />
      <Panel id={id} x={186} y={30} w={70} h={46} r={9} />
      <circle cx="202" cy="53" r="9" fill={`url(#${id}-yellow)`} />
      <rect x="216" y="47" width="30" height="5" rx="2.5" fill={INK} fillOpacity="0.7" />
      <rect x="216" y="56" width="20" height="4" rx="2" fill={MUTED} />
      <path d="M221 76 V92" stroke={MUTED} strokeWidth="2" />
      <Panel id={id} x={186} y={92} w={70} h={46} r={9} />
      <rect x="194" y="106" width="18" height="18" rx="5" fill={`url(#${id}-violet)`} />
      <rect x="218" y="109" width="28" height="5" rx="2.5" fill={INK} fillOpacity="0.7" />
      <rect x="218" y="118" width="18" height="4" rx="2" fill={MUTED} />
    </Frame>
  );
}

export function EnterpriseIllustration({ className }: IllustrationProps) {
  const id = "ind-ent";
  const bars = [22, 34, 28, 44, 38, 54];
  return (
    <Frame id={id} className={className}>
      <Panel id={id} x={30} y={20} w={160} h={104} />
      <rect x="42" y="32" width="50" height="6" rx="3" fill={INK} fillOpacity="0.8" />
      <circle cx="176" cy="35" r="4" fill={TEAL} />
      {bars.map((h, i) => (
        <rect key={i} x={46 + i * 22} y={112 - h} width="13" height={h} rx="3" fill={i % 2 ? INK : i === 4 ? TEAL : YELLOW} />
      ))}
      <path d="M110 124 V138 M110 138 H60 V146 M110 138 H160 V146 M110 138 V146" stroke={MUTED} strokeWidth="2" />
      {[40, 90, 140].map((x, i) => (
        <rect key={x} x={x} y="146" width="40" height="14" rx="5" fill={[TEAL, CYAN, VIOLET][i]} />
      ))}
      <Panel id={id} x={176} y={56} w={78} h={78} />
      <circle cx="215" cy="88" r="18" stroke={LINE} strokeWidth="8" />
      <circle cx="215" cy="88" r="18" stroke={TEAL} strokeWidth="8" strokeDasharray="70 120" strokeLinecap="round" transform="rotate(-90 215 88)" />
      <rect x="192" y="118" width="46" height="5" rx="2.5" fill={MUTED} />
    </Frame>
  );
}
