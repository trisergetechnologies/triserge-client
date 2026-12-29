export default function CustomSoftwareVisual() {
  return (
    <svg
      viewBox="0 0 560 460"
      role="img"
      aria-label="Illustration of a custom business software interface with a navigation sidebar, workflow stages, a reporting chart and connected system integrations"
      className="h-auto w-full"
    >
      <defs>
        <linearGradient id="csv-accent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#14b8a6" />
          <stop offset="1" stopColor="#06b6d4" />
        </linearGradient>
        <pattern id="csv-dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#d4dcdc" />
        </pattern>
      </defs>

      <rect width="560" height="460" rx="24" fill="#f4f7f7" />
      <rect width="560" height="460" rx="24" fill="url(#csv-dots)" />

      {/* Main application window */}
      <rect x="36" y="44" width="440" height="320" rx="16" fill="#ffffff" stroke="#dfe5e5" />
      <path d="M36 80h440" stroke="#e8ecec" />
      <circle cx="56" cy="62" r="4" fill="#d4d4d4" />
      <circle cx="70" cy="62" r="4" fill="#d4d4d4" />
      <circle cx="84" cy="62" r="4" fill="#d4d4d4" />
      <rect x="300" y="56" width="156" height="12" rx="6" fill="#f1f3f3" />

      {/* Sidebar */}
      <path d="M36 80h104v284H52a16 16 0 0 1-16-16z" fill="#111111" />
      <rect x="50" y="100" width="76" height="22" rx="6" fill="#ffffff" fillOpacity="0.1" />
      <rect x="50" y="104" width="3" height="14" rx="1.5" fill="url(#csv-accent)" />
      <rect x="62" y="108" width="48" height="6" rx="3" fill="#ffffff" />
      {[142, 172, 202, 232].map((y) => (
        <rect key={y} x="62" y={y} width="50" height="6" rx="3" fill="#ffffff" fillOpacity="0.35" />
      ))}

      {/* Header */}
      <rect x="162" y="102" width="120" height="10" rx="5" fill="#222222" />
      <rect x="162" y="120" width="80" height="6" rx="3" fill="#cfcfcf" />
      <rect x="388" y="102" width="68" height="24" rx="12" fill="url(#csv-accent)" />

      {/* Workflow stages */}
      <path d="M180 168h260" stroke="#dfe5e5" strokeWidth="2" />
      <path d="M180 168h130" stroke="#14b8a6" strokeWidth="2" />
      {[180, 245, 310, 375, 440].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="168" r="9" fill={i < 3 ? "#14b8a6" : "#ffffff"} stroke={i < 3 ? "#14b8a6" : "#cfd6d6"} strokeWidth="2" />
          <rect x={x - 16} y="186" width="32" height="5" rx="2.5" fill="#d9dede" />
        </g>
      ))}

      {/* Chart */}
      <rect x="162" y="212" width="170" height="130" rx="10" fill="#fafbfb" stroke="#e8ecec" />
      <rect x="176" y="226" width="60" height="6" rx="3" fill="#bfc6c6" />
      {[34, 52, 44, 66, 58, 78].map((h, i) => (
        <rect
          key={i}
          x={178 + i * 24}
          y={328 - h}
          width="14"
          height={h}
          rx="4"
          fill={i === 5 ? "url(#csv-accent)" : "#d5e7e6"}
        />
      ))}

      {/* Records */}
      {[212, 258, 304].map((y) => (
        <g key={y}>
          <rect x="346" y={y} width="110" height="38" rx="8" fill="#ffffff" stroke="#e8ecec" />
          <circle cx="364" cy={y + 19} r="7" fill="#ccfbf1" />
          <rect x="378" y={y + 12} width="58" height="5" rx="2.5" fill="#9aa3a3" />
          <rect x="378" y={y + 22} width="40" height="5" rx="2.5" fill="#dfe3e3" />
        </g>
      ))}

      {/* Integration card */}
      <rect x="300" y="300" width="224" height="120" rx="14" fill="#ffffff" stroke="#dfe5e5" />
      <rect x="318" y="318" width="84" height="7" rx="3.5" fill="#222222" />
      <path d="M352 370h120" stroke="#99d5d0" strokeWidth="2" strokeDasharray="4 5" />
      {[352, 412, 472].map((x, i) => (
        <g key={x}>
          <rect x={x - 18} y="352" width="36" height="36" rx="10" fill={i === 1 ? "#111111" : "#f0fdfa"} stroke={i === 1 ? "#111111" : "#b7e4df"} />
          {i === 0 && <path d={`M${x - 7} 366h14M${x - 7} 372h14M${x - 7} 378h9`} stroke="#0f766e" strokeWidth="2" strokeLinecap="round" />}
          {i === 1 && <path d={`M${x - 4} 363l-6 7 6 7M${x + 4} 363l6 7-6 7`} fill="none" stroke="#2dd4bf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
          {i === 2 && <circle cx={x} cy="370" r="7" fill="none" stroke="#0f766e" strokeWidth="2" />}
        </g>
      ))}
      <rect x="318" y="400" width="120" height="5" rx="2.5" fill="#dfe3e3" />
    </svg>
  );
}
