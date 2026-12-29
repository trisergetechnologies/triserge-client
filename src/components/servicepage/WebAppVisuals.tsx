export function WebAppHeroVisual() {
  const rows = [
    { label: "Order request", status: "Approved", tone: "#0f766e", bg: "#ccfbf1" },
    { label: "Account update", status: "In review", tone: "#0e7490", bg: "#cffafe" },
    { label: "Support ticket", status: "Open", tone: "#555555", bg: "#f1f3f3" },
    { label: "Invoice sync", status: "Approved", tone: "#0f766e", bg: "#ccfbf1" },
  ];

  return (
    <svg
      viewBox="0 0 600 470"
      role="img"
      aria-label="Illustration of a web application dashboard in a desktop browser, with navigation, search, a data table and a chart, alongside a responsive mobile view of the same application"
      className="h-auto w-full"
      fontFamily="inherit"
    >
      <rect width="600" height="470" rx="24" fill="#f4f7f7" />

      {/* Browser window */}
      <rect x="28" y="32" width="500" height="360" rx="14" fill="#ffffff" stroke="#d9e0e0" />
      <path d="M28 46a14 14 0 0 1 14-14h472a14 14 0 0 1 14 14v22H28z" fill="#eef2f2" />
      {[48, 62, 76].map((x) => (
        <circle key={x} cx={x} cy="50" r="4" fill="#c7cfcf" />
      ))}
      <rect x="110" y="41" width="300" height="18" rx="9" fill="#ffffff" />
      <rect x="122" y="47" width="6" height="6" rx="1.5" fill="#14b8a6" />
      <text x="134" y="53.5" fontSize="9" fill="#6b7575">app.yourbusiness.com/dashboard</text>

      {/* Sidebar */}
      <path d="M28 68h108v324H42a14 14 0 0 1-14-14z" fill="#fafbfb" />
      <path d="M136 68v324" stroke="#e8ecec" />
      <rect x="42" y="84" width="16" height="16" rx="5" fill="#14b8a6" />
      <rect x="64" y="89" width="50" height="6" rx="3" fill="#222222" />
      {["Dashboard", "Customers", "Requests", "Reports", "Settings"].map((item, i) => (
        <g key={item}>
          {i === 0 && <rect x="38" y="116" width="88" height="22" rx="6" fill="#111111" />}
          <circle cx="50" cy={127 + i * 28} r="3.5" fill={i === 0 ? "#2dd4bf" : "#c7cfcf"} />
          <text x="60" y={130.5 + i * 28} fontSize="9.5" fill={i === 0 ? "#ffffff" : "#6b7575"}>
            {item}
          </text>
        </g>
      ))}

      {/* Top bar */}
      <text x="154" y="98" fontSize="13" fontWeight="600" fill="#111111">Dashboard</text>
      <rect x="300" y="84" width="150" height="20" rx="10" fill="#f4f6f6" stroke="#e3e8e8" />
      <circle cx="311" cy="93.5" r="3" fill="none" stroke="#8a9494" strokeWidth="1.2" />
      <text x="320" y="97" fontSize="8.5" fill="#8a9494">Search records</text>
      <circle cx="500" cy="94" r="10" fill="#ccfbf1" />

      {/* Chart */}
      <rect x="154" y="118" width="356" height="100" rx="10" fill="#ffffff" stroke="#e8ecec" />
      <text x="168" y="136" fontSize="9" fontWeight="600" fill="#444444">Activity</text>
      <path d="M168 200 C200 190 215 170 245 176 S295 196 325 170 S380 150 410 160 S470 140 496 136 V206 H168z" fill="#ccfbf1" fillOpacity="0.7" />
      <path d="M168 200 C200 190 215 170 245 176 S295 196 325 170 S380 150 410 160 S470 140 496 136" fill="none" stroke="#0d9488" strokeWidth="2" />
      <circle cx="325" cy="170" r="4" fill="#ffffff" stroke="#0d9488" strokeWidth="2" />

      {/* Table */}
      <rect x="154" y="230" width="356" height="146" rx="10" fill="#ffffff" stroke="#e8ecec" />
      <text x="168" y="248" fontSize="9" fontWeight="600" fill="#444444">Recent requests</text>
      {rows.map((row, i) => {
        const y = 258 + i * 28;
        return (
          <g key={row.label}>
            <path d={`M154 ${y}h356`} stroke="#f0f2f2" />
            <rect x="168" y={y + 10} width="8" height="8" rx="2" fill="none" stroke="#c7cfcf" />
            <text x="186" y={y + 17.5} fontSize="9" fill="#333333">{row.label}</text>
            <rect x="290" y={y + 12} width="50" height="5" rx="2.5" fill="#e3e8e8" />
            <rect x="360" y={y + 7} width="52" height="15" rx="7.5" fill={row.bg} />
            <text x="386" y={y + 17.5} fontSize="8" textAnchor="middle" fill={row.tone}>{row.status}</text>
          </g>
        );
      })}

      {/* Mobile preview */}
      <rect x="452" y="214" width="124" height="232" rx="20" fill="#111111" />
      <rect x="458" y="220" width="112" height="220" rx="15" fill="#ffffff" />
      <rect x="498" y="226" width="32" height="5" rx="2.5" fill="#111111" />
      <rect x="468" y="242" width="92" height="12" rx="6" fill="#f1f3f3" />
      <text x="470" y="274" fontSize="10" fontWeight="600" fill="#111111">Dashboard</text>
      <rect x="468" y="284" width="92" height="48" rx="8" fill="#f0fdfa" stroke="#c9ece8" />
      <path d="M476 322 C490 316 498 304 512 308 S540 300 552 294" fill="none" stroke="#0d9488" strokeWidth="2" />
      {[342, 368, 394].map((y, i) => (
        <g key={y}>
          <rect x="468" y={y} width="92" height="20" rx="6" fill="#fafbfb" stroke="#e8ecec" />
          <circle cx="479" cy={y + 10} r="4" fill={i === 2 ? "#d4d4d4" : "#5eead4"} />
          <rect x="489" y={y + 8} width="44" height="4" rx="2" fill="#c7cfcf" />
        </g>
      ))}
      <rect x="468" y="420" width="92" height="12" rx="6" fill="#14b8a6" />
    </svg>
  );
}

export function WebsitePreview() {
  return (
    <svg
      viewBox="0 0 320 150"
      role="img"
      aria-label="Illustration of an informational website page with a headline, text and an image"
      className="h-auto w-full"
    >
      <rect width="320" height="150" rx="12" fill="#f4f6f6" />
      <rect x="24" y="18" width="272" height="114" rx="8" fill="#ffffff" stroke="#e0e5e5" />
      <path d="M24 34h272" stroke="#eceff0" />
      <rect x="40" y="50" width="100" height="9" rx="4.5" fill="#333333" />
      <rect x="40" y="66" width="80" height="9" rx="4.5" fill="#333333" />
      <rect x="40" y="86" width="110" height="5" rx="2.5" fill="#d4dada" />
      <rect x="40" y="97" width="96" height="5" rx="2.5" fill="#d4dada" />
      <rect x="40" y="108" width="70" height="5" rx="2.5" fill="#d4dada" />
      <rect x="170" y="48" width="110" height="70" rx="6" fill="#e6eaea" />
      <path d="M180 108l26-30 18 18 14-12 32 24z" fill="#cfd6d6" />
      <circle cx="256" cy="64" r="7" fill="#cfd6d6" />
    </svg>
  );
}

export function WebAppPreview() {
  return (
    <svg
      viewBox="0 0 320 150"
      role="img"
      aria-label="Illustration of an interactive web application with a sidebar, form fields, a toggle and an action button"
      className="h-auto w-full"
    >
      <rect width="320" height="150" rx="12" fill="#f0f7f7" />
      <rect x="24" y="18" width="272" height="114" rx="8" fill="#ffffff" stroke="#d6e4e4" />
      <path d="M24 34h272" stroke="#e6eeee" />
      <rect x="24" y="34" width="56" height="98" fill="#f6f9f9" />
      <rect x="32" y="44" width="40" height="10" rx="4" fill="#14b8a6" />
      <rect x="34" y="64" width="32" height="5" rx="2.5" fill="#cfd8d8" />
      <rect x="34" y="78" width="32" height="5" rx="2.5" fill="#cfd8d8" />
      <rect x="34" y="92" width="32" height="5" rx="2.5" fill="#cfd8d8" />
      <rect x="94" y="46" width="120" height="16" rx="4" fill="#ffffff" stroke="#cfd8d8" />
      <rect x="94" y="70" width="120" height="16" rx="4" fill="#ffffff" stroke="#cfd8d8" />
      <rect x="100" y="52" width="50" height="4" rx="2" fill="#9aa5a5" />
      <rect x="100" y="76" width="36" height="4" rx="2" fill="#9aa5a5" />
      <rect x="230" y="48" width="28" height="14" rx="7" fill="#14b8a6" />
      <circle cx="251" cy="55" r="5" fill="#ffffff" />
      <rect x="230" y="72" width="28" height="14" rx="7" fill="#d4dada" />
      <circle cx="237" cy="79" r="5" fill="#ffffff" />
      <rect x="94" y="98" width="64" height="18" rx="9" fill="#111111" />
      <path d="M150 108l14 6-6 2-2 6z" fill="#ffffff" stroke="#111111" strokeWidth="1.2" />
      <rect x="230" y="98" width="50" height="18" rx="4" fill="#ccfbf1" />
    </svg>
  );
}

export function AppArchitectureDiagram() {
  const layers = [
    { title: "User interface", detail: "Browser" },
    { title: "Application logic", detail: "APIs and services" },
    { title: "Data layer", detail: "Database" },
  ];

  return (
    <div
      role="img"
      aria-label="Diagram showing a web application's user interface in the browser connected to application logic and APIs, which connect to the database"
      className="rounded-2xl border border-[#E5E5E5] bg-[#f7f8f8] p-6 sm:p-8"
    >
      {layers.map((layer, i) => (
        <div key={layer.title}>
          {i > 0 && <div className="mx-auto h-6 w-px bg-teal-500" />}
          <div
            className={`flex items-center justify-between gap-4 rounded-xl border px-5 py-4 ${
              i === 1 ? "border-[#111111] bg-[#111111] text-white" : "border-[#dfe5e5] bg-white text-[#111111]"
            }`}
          >
            <span className="text-sm font-semibold sm:text-base">{layer.title}</span>
            <span className={`text-xs sm:text-sm ${i === 1 ? "text-teal-300" : "text-[#666666]"}`}>{layer.detail}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
