import { FileText, Lock } from "lucide-react";

export function ProfessionalHeroVisual() {
  const columns = [
    { title: "To do", cards: [0.7, 0.5] },
    { title: "In progress", cards: [0.8, 0.6, 0.45] },
    { title: "Review", cards: [0.65] },
  ];
  const flow = ["Enquiry", "Engagement", "Delivery", "Report"];

  return (
    <svg
      viewBox="0 0 600 500"
      role="img"
      aria-label="Illustrative professional services workspace showing a project task board, a client record and a workflow from enquiry to report"
      className="h-auto w-full"
      fontFamily="inherit"
    >
      <rect width="600" height="500" rx="24" fill="#f4f7f7" />

      {/* Project board */}
      <rect x="28" y="30" width="360" height="300" rx="14" fill="#ffffff" stroke="#d9e0e0" />
      <path d="M28 44a14 14 0 0 1 14-14h332a14 14 0 0 1 14 14v26H28z" fill="#111111" />
      <text x="46" y="55" fontSize="11.5" fontWeight="600" fill="#ffffff">Project workspace</text>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={366 - i * 12} cy="50" r="8" fill={["#2dd4bf", "#0891b2", "#d3dada"][i]} stroke="#111111" strokeWidth="2" />
      ))}
      {columns.map((column, c) => {
        const x = 44 + c * 112;
        return (
          <g key={column.title}>
            <rect x={x} y="86" width="104" height="228" rx="10" fill="#f7f8f8" />
            <text x={x + 10} y="106" fontSize="10" fontWeight="600" fill="#333333">{column.title}</text>
            {column.cards.map((w, i) => {
              const y = 118 + i * 62;
              return (
                <g key={i}>
                  <rect x={x + 8} y={y} width="88" height="52" rx="8" fill="#ffffff" stroke="#e3e8e8" />
                  <rect x={x + 18} y={y + 12} width={68 * w} height="5" rx="2.5" fill="#9aa5a5" />
                  <rect x={x + 18} y={y + 23} width="50" height="4" rx="2" fill="#dde3e3" />
                  <circle cx={x + 24} cy={y + 39} r="5" fill={c === 1 ? "#0f766e" : c === 2 ? "#0891b2" : "#c7cfcf"} />
                  <rect x={x + 56} y={y + 35} width="30" height="8" rx="4" fill={c === 1 ? "#e6f6f4" : "#eef1f1"} />
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Client record */}
      <path d="M388 120h20" stroke="#14b8a6" strokeWidth="1.5" strokeDasharray="4 4" />
      <rect x="408" y="30" width="164" height="180" rx="14" fill="#ffffff" stroke="#d9e0e0" />
      <text x="424" y="54" fontSize="10" fill="#0f766e">Client record</text>
      <rect x="424" y="68" width="32" height="32" rx="9" fill="#0f766e" />
      <rect x="466" y="76" width="80" height="6" rx="3" fill="#9aa5a5" />
      <rect x="466" y="89" width="56" height="5" rx="2.5" fill="#dde3e3" />
      {["Active engagement", "Documents", "Requests"].map((label, i) => (
        <g key={label}>
          <rect x="424" y={114 + i * 28} width="132" height="22" rx="6" fill={i === 0 ? "#f0fdfa" : "#f7f8f8"} />
          <text x="434" y={128.5 + i * 28} fontSize="9.5" fill={i === 0 ? "#0f766e" : "#444444"}>{label}</text>
        </g>
      ))}

      {/* Approval */}
      <path d="M388 280h20" stroke="#14b8a6" strokeWidth="1.5" strokeDasharray="4 4" />
      <rect x="408" y="226" width="164" height="104" rx="14" fill="#f0fdfa" stroke="#c9ece8" />
      <text x="424" y="250" fontSize="10" fill="#0f766e">Approval</text>
      <rect x="424" y="262" width="120" height="6" rx="3" fill="#9fcfc9" />
      <rect x="424" y="275" width="90" height="5" rx="2.5" fill="#c4e3df" />
      <rect x="424" y="294" width="62" height="22" rx="11" fill="#0f766e" />
      <text x="455" y="308.5" fontSize="9" fontWeight="600" textAnchor="middle" fill="#ffffff">Approve</text>
      <rect x="494" y="294" width="62" height="22" rx="11" fill="#ffffff" />
      <text x="525" y="308.5" fontSize="9" textAnchor="middle" fill="#0f766e">Review</text>

      {/* Workflow */}
      <path d="M208 330v22M490 330v22" stroke="#14b8a6" strokeWidth="1.5" />
      <rect x="28" y="352" width="544" height="118" rx="14" fill="#ffffff" stroke="#d9e0e0" />
      <text x="48" y="380" fontSize="11" fontWeight="600" fill="#222222">Service workflow</text>
      <path d="M100 414h400" stroke="#e3e8e8" strokeWidth="3" />
      <path d="M100 414h267" stroke="#14b8a6" strokeWidth="3" />
      {flow.map((step, i) => {
        const x = 100 + i * 133.3;
        const done = i < 3;
        return (
          <g key={step}>
            <circle cx={x} cy="414" r="10" fill={done ? "#0f766e" : "#ffffff"} stroke={done ? "#0f766e" : "#c7cfcf"} strokeWidth="2" />
            {done && <path d={`M${x - 4} 414l3 3 5-6`} fill="none" stroke="#ffffff" strokeWidth="1.8" />}
            <text x={x} y="446" fontSize="10" textAnchor="middle" fill={done ? "#222222" : "#777777"}>{step}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function DocumentPreview() {
  const docs = [
    { name: "Engagement letter", access: "Partners" },
    { name: "Project brief", access: "Team" },
    { name: "Monthly report", access: "Client" },
  ];
  return (
    <figure className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
      <div role="img" aria-label="Illustrative document library listing three business documents with different access levels">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold text-[#111111]">Document library</span>
          <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">Access controlled</span>
        </div>
        <div className="mt-4 space-y-2">
          {docs.map((doc) => (
            <div key={doc.name} className="flex items-center gap-3 rounded-xl bg-[#f7f8f8] px-4 py-3">
              <FileText className="h-4 w-4 shrink-0 text-teal-700" />
              <span className="min-w-0 flex-1 text-sm text-[#222222]">{doc.name}</span>
              <span className="flex shrink-0 items-center gap-1 text-xs text-[#555555]">
                <Lock className="h-3 w-3" />
                {doc.access}
              </span>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-[#666666]">
        An illustrative document library with access set for each file.
      </figcaption>
    </figure>
  );
}
