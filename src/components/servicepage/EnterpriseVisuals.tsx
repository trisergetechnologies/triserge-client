export function EnterpriseHeroVisual() {
  const departments = ["Sales", "Operations", "Finance", "Procurement"];
  const systems = ["CRM", "ERP", "Legacy app", "Reporting"];

  return (
    <svg
      viewBox="0 0 600 500"
      role="img"
      aria-label="Illustrative business systems diagram connecting sales, operations, finance and procurement departments through an integration layer to CRM, ERP, legacy and reporting applications"
      className="h-auto w-full"
      fontFamily="inherit"
    >
      <rect width="600" height="500" rx="24" fill="#f4f7f7" />

      <text x="30" y="44" fontSize="10" fontWeight="600" letterSpacing="1.2" fill="#0f766e">DEPARTMENTS</text>
      {departments.map((name, i) => {
        const x = 30 + i * 138;
        return (
          <g key={name}>
            <rect x={x} y="58" width="126" height="78" rx="12" fill="#ffffff" stroke="#d9e0e0" />
            <circle cx={x + 22} cy="82" r="9" fill={i % 2 ? "#0891b2" : "#0f766e"} />
            <text x={x + 38} y="86" fontSize="11" fontWeight="600" fill="#222222">{name}</text>
            <rect x={x + 14} y="104" width="98" height="5" rx="2.5" fill="#dde3e3" />
            <rect x={x + 14} y="116" width={60 + i * 8} height="5" rx="2.5" fill="#c4e3df" />
            <path d={`M${x + 63} 136v26`} stroke="#14b8a6" strokeWidth="1.5" />
          </g>
        );
      })}

      <rect x="30" y="162" width="540" height="150" rx="14" fill="#ffffff" stroke="#d9e0e0" />
      <path d="M30 176a14 14 0 0 1 14-14h512a14 14 0 0 1 14 14v24H30z" fill="#111111" />
      <text x="50" y="186" fontSize="11.5" fontWeight="600" fill="#ffffff">Connected operations</text>
      <rect x="462" y="172" width="90" height="20" rx="10" fill="#ffffff" fillOpacity="0.12" />
      <text x="507" y="185.5" fontSize="9" textAnchor="middle" fill="#99f6e4">Integration layer</text>

      {["Request", "Approval", "Update", "Notify"].map((step, i) => {
        const x = 50 + i * 128;
        return (
          <g key={step}>
            <rect x={x} y="222" width="104" height="34" rx="17" fill={i < 3 ? "#e6f6f4" : "#f7f8f8"} />
            <text x={x + 52} y="243" fontSize="10.5" fontWeight="600" textAnchor="middle" fill={i < 3 ? "#0f766e" : "#555555"}>{step}</text>
            {i < 3 && <path d={`M${x + 108} 239h16m-5-4 5 4-5 4`} fill="none" stroke="#14b8a6" strokeWidth="1.5" />}
          </g>
        );
      })}
      <rect x="50" y="276" width="500" height="16" rx="8" fill="#f7f8f8" />
      <rect x="50" y="276" width="360" height="16" rx="8" fill="#14b8a6" fillOpacity="0.35" />

      {systems.map((name, i) => {
        const x = 30 + i * 138;
        return (
          <g key={name}>
            <path d={`M${x + 63} 312v26`} stroke="#14b8a6" strokeWidth="1.5" strokeDasharray={i === 2 ? "4 4" : undefined} />
            <rect x={x} y="338" width="126" height="64" rx="12" fill="#ffffff" stroke="#d9e0e0" />
            <rect x={x + 14} y="352" width="16" height="16" rx="4" fill={i === 2 ? "#c7cfcf" : "#111111"} />
            <text x={x + 38} y="364" fontSize="11" fontWeight="600" fill="#222222">{name}</text>
            <rect x={x + 14} y="382" width="98" height="5" rx="2.5" fill="#dde3e3" />
            <path d={`M${x + 63} 402v22`} stroke="#14b8a6" strokeWidth="1.5" />
          </g>
        );
      })}

      <rect x="30" y="424" width="540" height="44" rx="12" fill="#111111" />
      <ellipse cx="62" cy="440" rx="10" ry="4" fill="#2dd4bf" />
      <path d="M52 440v12c0 2.2 4.5 4 10 4s10-1.8 10-4v-12" fill="#2dd4bf" fillOpacity="0.6" />
      <text x="86" y="450" fontSize="11" fontWeight="600" fill="#ffffff">Shared business data</text>
      <text x="550" y="450" fontSize="10" textAnchor="end" fill="#99f6e4">Role-based access</text>
    </svg>
  );
}
