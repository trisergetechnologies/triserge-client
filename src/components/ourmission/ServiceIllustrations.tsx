import type { ReactNode } from "react";

type IllustrationProps = {
  className?: string;
};

function Canvas({
  id,
  from,
  to,
  className,
  children,
}: IllustrationProps & { id: string; from: string; to: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 320 190"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <defs>
        <linearGradient id={`${id}-a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0b1220" />
        </linearGradient>
        <linearGradient id={`${id}-line`} gradientUnits="userSpaceOnUse" x1="40" y1="0" x2="280" y2="0">
          <stop offset="0%" stopColor={from} stopOpacity="0.55" />
          <stop offset="50%" stopColor={from} stopOpacity="0.9" />
          <stop offset="100%" stopColor={to} stopOpacity="0.6" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor={from} stopOpacity="0.35" />
          <stop offset="100%" stopColor={to} stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" stroke="#ffffff" strokeOpacity="0.06" />
        </pattern>
      </defs>
      <rect width="320" height="190" fill={`url(#${id}-grid)`} />
      <ellipse cx="160" cy="95" rx="140" ry="85" fill={`url(#${id}-glow)`} />
      {children}
    </svg>
  );
}

export function CustomSoftwareIllustration({ className }: IllustrationProps) {
  const id = "svc-cs";
  return (
    <Canvas id={id} from="#5eead4" to="#0ea5e9" className={className}>
      <path
        d="M160 52 V70 M160 70 H86 V86 M160 70 H234 V86 M86 120 V136 H160 M234 120 V136 H160 M160 136 V146"
        stroke={`url(#${id}-line)`}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M160 70 V92" stroke="#5eead4" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="3 4" />
      <rect x="118" y="18" width="84" height="34" rx="10" fill={`url(#${id}-a)`} />
      <path d="M140 29 L133 35 L140 41 M180 29 L187 35 L180 41 M164 27 L156 43" stroke="#042f2e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="52" y="86" width="68" height="34" rx="9" fill={`url(#${id}-b)`} stroke="#5eead4" strokeOpacity="0.45" />
      <rect x="62" y="96" width="30" height="5" rx="2.5" fill="#5eead4" />
      <rect x="62" y="106" width="46" height="4" rx="2" fill="#475569" />
      <rect x="130" y="92" width="60" height="30" rx="9" fill="#0f3d3e" stroke="#2dd4bf" strokeOpacity="0.6" />
      <rect x="140" y="101" width="10" height="12" rx="3" fill="#2dd4bf" />
      <rect x="155" y="101" width="10" height="12" rx="3" fill="#38bdf8" />
      <rect x="170" y="101" width="10" height="12" rx="3" fill="#818cf8" />
      <rect x="200" y="86" width="68" height="34" rx="9" fill={`url(#${id}-b)`} stroke="#38bdf8" strokeOpacity="0.45" />
      <rect x="210" y="96" width="36" height="5" rx="2.5" fill="#38bdf8" />
      <rect x="210" y="106" width="28" height="4" rx="2" fill="#475569" />
      <g transform="translate(160 160)">
        <path d="M-26 -8 V8 C-26 16 26 16 26 8 V-8" fill="#0b1a2e" stroke="#67e8f9" strokeOpacity="0.5" />
        <ellipse cx="0" cy="-8" rx="26" ry="7" fill={`url(#${id}-a)`} />
        <path d="M-26 0 C-26 8 26 8 26 0" stroke="#67e8f9" strokeOpacity="0.35" />
      </g>
      <circle cx="86" cy="70" r="3.5" fill="#ccfbf1" />
      <circle cx="234" cy="70" r="3.5" fill="#bae6fd" />
      <rect x="24" y="30" width="22" height="22" rx="6" stroke="#5eead4" strokeOpacity="0.35" transform="rotate(12 35 41)" />
      <rect x="276" y="138" width="18" height="18" rx="5" stroke="#38bdf8" strokeOpacity="0.4" transform="rotate(-14 285 147)" />
    </Canvas>
  );
}

export function WebAppIllustration({ className }: IllustrationProps) {
  const id = "svc-web";
  return (
    <Canvas id={id} from="#67e8f9" to="#3b82f6" className={className}>
      <g transform="rotate(-5 110 90)">
        <rect x="26" y="30" width="170" height="118" rx="12" fill={`url(#${id}-b)`} stroke="#67e8f9" strokeOpacity="0.35" />
        <path d="M26 52 H196" stroke="#ffffff" strokeOpacity="0.1" />
        <circle cx="39" cy="41" r="3" fill="#5eead4" />
        <circle cx="49" cy="41" r="3" fill="#67e8f9" />
        <circle cx="59" cy="41" r="3" fill="#60a5fa" />
        <rect x="72" y="37" width="80" height="8" rx="4" fill="#ffffff" fillOpacity="0.08" />
        <rect x="38" y="64" width="26" height="72" rx="6" fill="#ffffff" fillOpacity="0.05" />
        <rect x="43" y="72" width="16" height="4" rx="2" fill="#67e8f9" />
        <rect x="43" y="82" width="12" height="4" rx="2" fill="#475569" />
        <rect x="43" y="92" width="14" height="4" rx="2" fill="#475569" />
        <rect x="74" y="64" width="50" height="24" rx="6" fill={`url(#${id}-a)`} opacity="0.85" />
        <rect x="132" y="64" width="52" height="24" rx="6" fill="#1e3a5f" />
        <path d="M76 130 L98 112 L118 120 L142 100 L162 108 L182 96" stroke={`url(#${id}-a)`} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="rotate(4 230 110)">
        <rect x="168" y="62" width="126" height="100" rx="12" fill="#0c1a33" stroke="#60a5fa" strokeOpacity="0.55" />
        <path d="M168 80 H294" stroke="#ffffff" strokeOpacity="0.1" />
        <circle cx="179" cy="71" r="2.5" fill="#93c5fd" />
        <circle cx="188" cy="71" r="2.5" fill="#67e8f9" />
        <rect x="182" y="122" width="12" height="26" rx="3" fill="#1d4ed8" />
        <rect x="200" y="108" width="12" height="40" rx="3" fill="#2563eb" />
        <rect x="218" y="116" width="12" height="32" rx="3" fill="#0ea5e9" />
        <rect x="236" y="96" width="12" height="52" rx="3" fill={`url(#${id}-a)`} />
        <circle cx="270" cy="104" r="11" stroke="#1e3a5f" strokeWidth="5" />
        <circle cx="270" cy="104" r="11" stroke="#67e8f9" strokeWidth="5" strokeDasharray="44 70" strokeLinecap="round" />
        <rect x="258" y="128" width="24" height="4" rx="2" fill="#475569" />
        <rect x="258" y="138" width="16" height="4" rx="2" fill="#334155" />
      </g>
      <path d="M150 150 L150 172 L156 166 L161 176 L165 174 L160 164 L168 164 Z" fill="#f0f9ff" stroke="#0b1220" strokeWidth="1.2" />
    </Canvas>
  );
}

export function MobileAppIllustration({ className }: IllustrationProps) {
  const id = "svc-mob";
  return (
    <Canvas id={id} from="#c4b5fd" to="#6366f1" className={className}>
      <g transform="rotate(-12 108 100)">
        <rect x="70" y="36" width="72" height="128" rx="16" fill={`url(#${id}-b)`} stroke="#818cf8" strokeOpacity="0.35" />
        <rect x="80" y="56" width="52" height="30" rx="8" fill="#312e81" />
        <rect x="80" y="94" width="40" height="5" rx="2.5" fill="#475569" />
        <rect x="80" y="105" width="30" height="5" rx="2.5" fill="#334155" />
      </g>
      <g transform="rotate(12 214 100)">
        <rect x="178" y="36" width="72" height="128" rx="16" fill={`url(#${id}-b)`} stroke="#22d3ee" strokeOpacity="0.35" />
        <circle cx="214" cy="72" r="16" fill="#164e63" />
        <rect x="188" y="98" width="52" height="5" rx="2.5" fill="#475569" />
        <rect x="188" y="109" width="34" height="5" rx="2.5" fill="#334155" />
      </g>
      <rect x="120" y="16" width="82" height="158" rx="18" fill="#0b1024" stroke={`url(#${id}-a)`} strokeWidth="2" />
      <rect x="148" y="24" width="26" height="6" rx="3" fill="#1e1b4b" />
      <rect x="130" y="40" width="62" height="46" rx="10" fill={`url(#${id}-a)`} />
      <path d="M138 76 L152 62 L162 70 L176 54 L184 60" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="138" cy="102" r="7" fill="#22d3ee" fillOpacity="0.8" />
      <rect x="151" y="97" width="38" height="4" rx="2" fill="#cbd5e1" fillOpacity="0.7" />
      <rect x="151" y="105" width="26" height="4" rx="2" fill="#475569" />
      <circle cx="138" cy="124" r="7" fill="#a78bfa" fillOpacity="0.8" />
      <rect x="151" y="119" width="34" height="4" rx="2" fill="#cbd5e1" fillOpacity="0.7" />
      <rect x="151" y="127" width="22" height="4" rx="2" fill="#475569" />
      <rect x="130" y="146" width="62" height="16" rx="8" fill="#ffffff" fillOpacity="0.07" />
      <circle cx="144" cy="154" r="3" fill="#c4b5fd" />
      <circle cx="161" cy="154" r="3" fill="#64748b" />
      <circle cx="178" cy="154" r="3" fill="#64748b" />
      <rect x="196" y="20" width="58" height="24" rx="12" fill="#1e1b4b" stroke="#c4b5fd" strokeOpacity="0.5" />
      <circle cx="208" cy="32" r="5" fill="#22d3ee" />
      <rect x="218" y="30" width="26" height="4" rx="2" fill="#c4b5fd" />
    </Canvas>
  );
}

export function SaasIllustration({ className }: IllustrationProps) {
  const id = "svc-saas";
  return (
    <Canvas id={id} from="#22d3ee" to="#8b5cf6" className={className}>
      <path
        d="M160 92 V112 M160 112 H72 V126 M160 112 H248 V126 M160 112 V126"
        stroke={`url(#${id}-line)`}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M112 92 H208 C226 92 238 80 238 64 C238 49 226 38 211 38 C205 22 190 12 172 12 C152 12 136 25 132 43 C128 41 124 40 120 40 C104 40 92 52 92 67 C92 81 100 92 112 92 Z"
        fill={`url(#${id}-a)`}
        opacity="0.92"
      />
      <path d="M150 58 L160 48 L170 58 M160 48 V74" stroke="#0b1220" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {[
        { x: 40, c: "#22d3ee" },
        { x: 128, c: "#60a5fa" },
        { x: 216, c: "#a78bfa" },
      ].map(({ x, c }) => (
        <g key={x}>
          <rect x={x} y="126" width="64" height="46" rx="10" fill={`url(#${id}-b)`} stroke={c} strokeOpacity="0.5" />
          <rect x={x + 10} y="136" width="14" height="14" rx="4" fill={c} />
          <rect x={x + 30} y="138" width="24" height="4" rx="2" fill="#cbd5e1" fillOpacity="0.6" />
          <rect x={x + 30} y="146" width="16" height="3" rx="1.5" fill="#475569" />
          <rect x={x + 10} y="158" width="44" height="4" rx="2" fill="#1e293b" />
          <rect x={x + 10} y="158" width="28" height="4" rx="2" fill={c} fillOpacity="0.8" />
        </g>
      ))}
      <circle cx="60" cy="56" r="14" fill="#0f172a" stroke="#22d3ee" strokeOpacity="0.45" />
      <path d="M54 56 L58 60 L66 52" stroke="#22d3ee" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="266" cy="62" r="12" fill="#0f172a" stroke="#a78bfa" strokeOpacity="0.5" />
      <circle cx="266" cy="62" r="4" fill="#a78bfa" />
      <path d="M74 56 H92 M238 62 H254" stroke="#94a3b8" strokeOpacity="0.4" strokeDasharray="3 4" />
    </Canvas>
  );
}

export function EcommerceIllustration({ className }: IllustrationProps) {
  const id = "svc-shop";
  return (
    <Canvas id={id} from="#38bdf8" to="#6366f1" className={className}>
      <rect x="28" y="24" width="176" height="142" rx="14" fill={`url(#${id}-b)`} stroke="#38bdf8" strokeOpacity="0.35" />
      <rect x="40" y="36" width="96" height="12" rx="6" fill="#ffffff" fillOpacity="0.08" />
      <circle cx="48" cy="42" r="3" stroke="#7dd3fc" strokeWidth="1.5" />
      <path d="M176 37 H180 L183 47 H192 L195 40 H181" stroke="#7dd3fc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      {[
        { x: 40, y: 58, fill: `url(#${id}-a)` },
        { x: 118, y: 58, fill: "#134e4a" },
        { x: 40, y: 110, fill: "#312e81" },
        { x: 118, y: 110, fill: "#0c4a6e" },
      ].map(({ x, y, fill }) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="70" height="44" rx="8" fill="#ffffff" fillOpacity="0.04" />
          <rect x={x + 5} y={y + 5} width="60" height="22" rx="5" fill={fill} />
          <rect x={x + 6} y={y + 33} width="30" height="4" rx="2" fill="#cbd5e1" fillOpacity="0.6" />
          <rect x={x + 48} y={y + 32} width="16" height="6" rx="3" fill="#38bdf8" />
        </g>
      ))}
      <g transform="rotate(5 246 104)">
        <rect x="196" y="50" width="100" height="112" rx="14" fill="#0c1a33" stroke="#818cf8" strokeOpacity="0.55" />
        <rect x="208" y="62" width="76" height="46" rx="9" fill={`url(#${id}-a)`} />
        <path d="M232 80 H260 L257 100 H235 Z" fill="#0b1220" fillOpacity="0.75" />
        <path d="M239 80 V76 C239 70 253 70 253 76 V80" stroke="#0b1220" strokeOpacity="0.75" strokeWidth="2.4" />
        <rect x="208" y="116" width="52" height="5" rx="2.5" fill="#e2e8f0" fillOpacity="0.8" />
        <rect x="208" y="126" width="34" height="4" rx="2" fill="#475569" />
        <rect x="208" y="138" width="76" height="14" rx="7" fill="#2dd4bf" />
        <rect x="230" y="143" width="32" height="4" rx="2" fill="#042f2e" fillOpacity="0.7" />
      </g>
    </Canvas>
  );
}

export function AiIllustration({ className }: IllustrationProps) {
  const id = "svc-ai";
  const left = [40, 77, 113, 150];
  const mid = [58, 95, 132];
  const right = [77, 113];
  return (
    <Canvas id={id} from="#a78bfa" to="#2dd4bf" className={className}>
      {left.map((ly) =>
        mid.map((my) => (
          <path key={`l${ly}-${my}`} d={`M70 ${ly} L160 ${my}`} stroke={`url(#${id}-line)`} strokeWidth="1.4" />
        )),
      )}
      {mid.map((my) =>
        right.map((ry) => (
          <path key={`r${my}-${ry}`} d={`M160 ${my} L250 ${ry}`} stroke={`url(#${id}-line)`} strokeWidth="1.4" />
        )),
      )}
      {left.map((y) => (
        <circle key={y} cx="70" cy={y} r="9" fill="#0f172a" stroke="#a78bfa" strokeWidth="2" />
      ))}
      {mid.map((y) => (
        <circle key={y} cx="160" cy={y} r="12" fill={`url(#${id}-a)`} />
      ))}
      {right.map((y) => (
        <circle key={y} cx="250" cy={y} r="10" fill="#0f172a" stroke="#2dd4bf" strokeWidth="2" />
      ))}
      <circle cx="160" cy="95" r="26" stroke="#c4b5fd" strokeOpacity="0.35" strokeDasharray="4 5" />
      <circle cx="160" cy="95" r="17" fill="#1e1b4b" stroke={`url(#${id}-a)`} strokeWidth="2" />
      <path d="M160 85 L163 92 L170 95 L163 98 L160 105 L157 98 L150 95 L157 92 Z" fill="#ede9fe" />
      <path d="M30 95 H56 M264 77 H290 M264 113 H290" stroke="#94a3b8" strokeOpacity="0.35" strokeDasharray="3 4" />
    </Canvas>
  );
}
