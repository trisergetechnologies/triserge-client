export function SaasHeroVisual() {
  const members = [
    { name: "Workspace owner", role: "Admin" },
    { name: "Team member", role: "Editor" },
    { name: "Team member", role: "Viewer" },
  ];

  return (
    <svg
      viewBox="0 0 600 460"
      role="img"
      aria-label="Illustrative SaaS dashboard showing workspace navigation, an analytics chart, team members with roles and a subscription plan panel"
      className="h-auto w-full"
      fontFamily="inherit"
    >
      <rect width="600" height="460" rx="24" fill="#f4f7f7" />
      <rect x="24" y="30" width="552" height="400" rx="14" fill="#ffffff" stroke="#d9e0e0" />
      <path d="M24 44a14 14 0 0 1 14-14h524a14 14 0 0 1 14 14v20H24z" fill="#eef2f2" />
      {[44, 58, 72].map((x) => (
        <circle key={x} cx={x} cy="47" r="4" fill="#c7cfcf" />
      ))}
      <rect x="150" y="39" width="300" height="16" rx="8" fill="#ffffff" />
      <rect x="162" y="44" width="6" height="6" rx="1.5" fill="#14b8a6" />
      <rect x="176" y="45" width="110" height="4" rx="2" fill="#d4dada" />

      {/* Sidebar */}
      <path d="M24 64h116v366H38a14 14 0 0 1-14-14z" fill="#111111" />
      <rect x="38" y="80" width="18" height="18" rx="5" fill="#14b8a6" />
      <text x="63" y="93" fontSize="10" fontWeight="600" fill="#ffffff">Workspace</text>
      {["Overview", "Analytics", "Team", "Billing", "Settings"].map((item, i) => (
        <g key={item}>
          {i === 0 && <rect x="34" y="116" width="96" height="24" rx="6" fill="#ffffff" fillOpacity="0.1" />}
          <circle cx="47" cy={128 + i * 30} r="3.5" fill={i === 0 ? "#2dd4bf" : "#6b7575"} />
          <text x="58" y={131.5 + i * 30} fontSize="10" fill={i === 0 ? "#ffffff" : "#b5bdbd"}>{item}</text>
        </g>
      ))}
      <rect x="34" y="372" width="96" height="42" rx="8" fill="#ffffff" fillOpacity="0.08" />
      <text x="44" y="389" fontSize="8.5" fill="#99f6e4">Usage</text>
      <rect x="44" y="398" width="76" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.15" />
      <rect x="44" y="398" width="46" height="5" rx="2.5" fill="#2dd4bf" />

      {/* Header */}
      <text x="158" y="94" fontSize="14" fontWeight="600" fill="#111111">Overview</text>
      <rect x="470" y="78" width="88" height="22" rx="11" fill="#14b8a6" />
      <text x="514" y="92.5" fontSize="9" fontWeight="600" textAnchor="middle" fill="#ffffff">Invite member</text>

      {/* Analytics */}
      <rect x="158" y="114" width="250" height="140" rx="10" fill="#ffffff" stroke="#e8ecec" />
      <text x="172" y="134" fontSize="10" fontWeight="600" fill="#333333">Product activity</text>
      {[40, 58, 50, 72, 64, 84, 76, 92].map((h, i) => (
        <rect key={i} x={174 + i * 28} y={240 - h} width="16" height={h} rx="4" fill={i === 7 ? "#14b8a6" : "#cdeae8"} />
      ))}

      {/* Subscription */}
      <rect x="420" y="114" width="138" height="140" rx="10" fill="#f0fdfa" stroke="#c9ece8" />
      <text x="434" y="134" fontSize="9" fill="#0f766e">Current plan</text>
      <text x="434" y="154" fontSize="13" fontWeight="600" fill="#111111">Team</text>
      <rect x="434" y="164" width="44" height="14" rx="7" fill="#ccfbf1" />
      <text x="456" y="174" fontSize="8" textAnchor="middle" fill="#0f766e">Active</text>
      <rect x="434" y="190" width="100" height="5" rx="2.5" fill="#b7dcd8" />
      <rect x="434" y="201" width="76" height="5" rx="2.5" fill="#b7dcd8" />
      <rect x="434" y="220" width="110" height="20" rx="10" fill="#111111" />
      <text x="489" y="233.5" fontSize="8.5" textAnchor="middle" fill="#ffffff">Manage subscription</text>

      {/* Team */}
      <rect x="158" y="268" width="400" height="144" rx="10" fill="#ffffff" stroke="#e8ecec" />
      <text x="172" y="289" fontSize="10" fontWeight="600" fill="#333333">Team members</text>
      {members.map((m, i) => {
        const y = 300 + i * 36;
        return (
          <g key={m.role}>
            <path d={`M158 ${y}h400`} stroke="#f0f2f2" />
            <circle cx="182" cy={y + 18} r="10" fill={i === 0 ? "#ccfbf1" : "#eef2f2"} />
            <text x="200" y={y + 16} fontSize="9.5" fill="#222222">{m.name}</text>
            <rect x="200" y={y + 22} width="70" height="4" rx="2" fill="#e3e8e8" />
            <rect x="380" y={y + 16} width="60" height="5" rx="2.5" fill="#e3e8e8" />
            <rect x="480" y={y + 10} width="60" height="17" rx="8.5" fill={i === 0 ? "#111111" : "#f1f3f3"} />
            <text x="510" y={y + 21.5} fontSize="8.5" textAnchor="middle" fill={i === 0 ? "#ffffff" : "#444444"}>{m.role}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function TenantDiagram() {
  const tenants = ["Tenant A", "Tenant B", "Tenant C"];
  return (
    <figure className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
      <div
        role="img"
        aria-label="Diagram of a multi-tenant SaaS platform in which three organisations use one shared application while each keeps separate data and access"
      >
        <div className="rounded-xl bg-[#111111] px-5 py-4 text-center text-sm font-semibold text-white sm:text-base">
          Shared SaaS application
        </div>
        <div className="mx-auto h-5 w-px bg-teal-500" />
        <div className="relative grid grid-cols-3 gap-2 pt-5 sm:gap-4">
          <span className="absolute left-[16.6%] right-[16.6%] top-0 h-px bg-teal-500" />
          {tenants.map((tenant) => (
            <div key={tenant} className="relative rounded-xl border border-[#dfe5e5] bg-[#f7f8f8] p-2.5 text-center sm:p-4">
              <span className="absolute -top-5 left-1/2 h-5 w-px bg-teal-500" />
              <p className="text-xs font-semibold text-[#111111] sm:text-sm">{tenant}</p>
              <p className="mt-1 text-[11px] text-[#666666] sm:text-xs">Own users and data</p>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-5 text-sm leading-6 text-[#666666]">
        A simplified view of multi-tenant architecture, where several organisations share one application with separated data and access.
      </figcaption>
    </figure>
  );
}
