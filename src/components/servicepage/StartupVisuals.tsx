import { Check } from "lucide-react";

export function StartupHeroVisual() {
  const modules = ["Auth", "Accounts", "Billing", "APIs"];
  const rows = [
    { name: "Onboarding", state: "Live", live: true },
    { name: "Team workspace", state: "Live", live: true },
    { name: "Reporting", state: "Next", live: false },
  ];

  return (
    <svg
      viewBox="0 0 600 500"
      role="img"
      aria-label="Illustrative SaaS product dashboard and mobile app screen connected to modular backend components for authentication, accounts, billing and APIs"
      className="h-auto w-full"
      fontFamily="inherit"
    >
      <rect width="600" height="500" rx="24" fill="#f4f7f7" />

      {/* Web product */}
      <rect x="28" y="32" width="420" height="290" rx="14" fill="#ffffff" stroke="#d9e0e0" />
      <path d="M28 46a14 14 0 0 1 14-14h392a14 14 0 0 1 14 14v22H28z" fill="#111111" />
      {[46, 60, 74].map((x) => (
        <circle key={x} cx={x} cy="50" r="4" fill="#ffffff" fillOpacity="0.25" />
      ))}
      <text x="96" y="54" fontSize="11" fontWeight="600" fill="#ffffff">Product workspace</text>

      <path d="M28 68h92v254H42a14 14 0 0 1-14-14z" fill="#f7f8f8" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          {i === 0 && <rect x="38" y="84" width="72" height="22" rx="6" fill="#e6f6f4" />}
          <rect x="48" y={92 + i * 30} width={i % 2 ? 40 : 52} height="6" rx="3" fill={i === 0 ? "#0f766e" : "#d3dada"} />
        </g>
      ))}

      <text x="140" y="100" fontSize="12" fontWeight="600" fill="#111111">Release plan</text>
      <rect x="330" y="86" width="98" height="20" rx="10" fill="#f0fdfa" stroke="#c9ece8" />
      <text x="379" y="99.5" fontSize="9" fontWeight="600" textAnchor="middle" fill="#0f766e">Version 1.0</text>

      {[0, 1, 2].map((i) => {
        const x = 140 + i * 99;
        return (
          <g key={i}>
            <rect x={x} y="120" width="90" height="58" rx="10" fill={i === 0 ? "#e6f6f4" : "#f7f8f8"} />
            <rect x={x + 12} y="134" width="36" height="5" rx="2.5" fill={i === 0 ? "#8fc9c2" : "#c7cfcf"} />
            <rect x={x + 12} y="150" width={i === 1 ? 44 : 56} height="12" rx="4" fill={i === 0 ? "#0f766e" : i === 1 ? "#0891b2" : "#d3dada"} />
          </g>
        );
      })}

      {rows.map((row, i) => {
        const y = 194 + i * 38;
        return (
          <g key={row.name}>
            <rect x="140" y={y} width="288" height="30" rx="8" fill="#ffffff" stroke="#eef1f1" />
            <circle cx="156" cy={y + 15} r="4" fill={row.live ? "#14b8a6" : "#c7cfcf"} />
            <text x="168" y={y + 19} fontSize="10.5" fontWeight="600" fill="#222222">{row.name}</text>
            <rect x="356" y={y + 6} width="60" height="18" rx="9" fill={row.live ? "#e6f6f4" : "#eef1f1"} />
            <text x="386" y={y + 18.5} fontSize="9" fontWeight="600" textAnchor="middle" fill={row.live ? "#0f766e" : "#555555"}>{row.state}</text>
          </g>
        );
      })}

      {/* Mobile */}
      <rect x="466" y="82" width="108" height="240" rx="18" fill="#ffffff" stroke="#d9e0e0" />
      <rect x="504" y="94" width="32" height="5" rx="2.5" fill="#e3e8e8" />
      <rect x="480" y="114" width="80" height="54" rx="10" fill="#111111" />
      <rect x="490" y="128" width="40" height="5" rx="2.5" fill="#2dd4bf" />
      <rect x="490" y="142" width="58" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.4" />
      <rect x="490" y="152" width="44" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.25" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="480" y={182 + i * 34} width="80" height="26" rx="7" fill="#f7f8f8" />
          <rect x="488" y={189 + i * 34} width="12" height="12" rx="3" fill={i === 1 ? "#0891b2" : "#14b8a6"} />
          <rect x="506" y={192 + i * 34} width="42" height="5" rx="2.5" fill="#c7cfcf" />
        </g>
      ))}
      <rect x="480" y="290" width="80" height="18" rx="9" fill="#0f766e" />

      {/* Connections */}
      <path d="M238 322v24M520 322v24M90 346h430" fill="none" stroke="#14b8a6" strokeWidth="1.5" />
      {modules.map((module, i) => {
        const x = 28 + i * 140;
        return (
          <g key={module}>
            <path d={`M${x + 62} 346v22`} stroke="#14b8a6" strokeWidth="1.5" />
            <rect x={x} y="368" width="124" height="56" rx="12" fill="#ffffff" stroke="#d9e0e0" />
            <rect x={x + 14} y="387" width="18" height="18" rx="5" fill={i % 2 ? "#0891b2" : "#0f766e"} />
            <text x={x + 42} y="400" fontSize="11.5" fontWeight="600" fill="#222222">{module}</text>
          </g>
        );
      })}
      <rect x="28" y="438" width="544" height="34" rx="10" fill="#111111" />
      <text x="300" y="459" fontSize="11" fontWeight="600" textAnchor="middle" fill="#ffffff">Application backend and database</text>
    </svg>
  );
}

export function MvpScopePreview() {
  const core = ["User accounts", "Core workflow", "Basic dashboard"];
  const later = ["Advanced reports", "Team permissions", "Extra integrations"];
  return (
    <figure className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
      <div role="img" aria-label="Illustrative MVP scope board separating first-release features from features planned for later">
        <p className="text-sm font-semibold text-[#111111]">MVP scope</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-teal-50/70 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-800">First release</p>
            <div className="mt-3 space-y-2">
              {core.map((item) => (
                <p key={item} className="flex items-center gap-2 text-sm text-[#222222]">
                  <Check className="h-4 w-4 shrink-0 text-teal-700" />
                  {item}
                </p>
              ))}
            </div>
          </div>
          <div className="rounded-xl bg-[#f7f8f8] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#555555]">Later</p>
            <div className="mt-3 space-y-2">
              {later.map((item) => (
                <p key={item} className="flex items-center gap-2 text-sm text-[#555555]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#a3adad]" />
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-[#666666]">
        An illustrative MVP scope that keeps the first release focused.
      </figcaption>
    </figure>
  );
}

export function TenancyPreview() {
  const tenants = [
    { name: "Organisation A", plan: "Team plan" },
    { name: "Organisation B", plan: "Starter plan" },
    { name: "Organisation C", plan: "Business plan" },
  ];
  return (
    <figure className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
      <div role="img" aria-label="Illustrative SaaS administration view listing three customer organisations on different subscription plans">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold text-[#111111]">Customer organisations</span>
          <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">Platform admin</span>
        </div>
        <div className="mt-4 space-y-2">
          {tenants.map((tenant, i) => (
            <div key={tenant.name} className="flex items-center gap-3 rounded-xl bg-[#f7f8f8] px-4 py-3">
              <span className={`h-7 w-7 shrink-0 rounded-lg ${i === 1 ? "bg-cyan-700" : "bg-teal-700"}`} />
              <span className="min-w-0 flex-1 text-sm font-medium text-[#111111]">{tenant.name}</span>
              <span className="shrink-0 text-xs text-[#555555]">{tenant.plan}</span>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-[#666666]">
        An illustrative view of several organisations using one SaaS platform.
      </figcaption>
    </figure>
  );
}
