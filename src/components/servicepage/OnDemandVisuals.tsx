import { MapPin } from "lucide-react";

export function OnDemandHeroVisual() {
  const slots = ["09:00", "11:30", "14:00", "16:30"];
  const jobs = [
    { title: "AC servicing", meta: "Today · 11:30", status: "Assigned", tone: "#0f766e", bg: "#e6f6f4" },
    { title: "Plumbing repair", meta: "Today · 14:00", status: "Requested", tone: "#0e7490", bg: "#e0f2fe" },
    { title: "Home cleaning", meta: "Tomorrow · 09:00", status: "Scheduled", tone: "#444444", bg: "#eef1f1" },
  ];

  return (
    <svg
      viewBox="0 0 600 520"
      role="img"
      aria-label="Illustrative on-demand platform showing a customer booking interface connected to a provider job dashboard and a location map with service status"
      className="h-auto w-full"
      fontFamily="inherit"
    >
      <rect width="600" height="520" rx="24" fill="#f4f7f7" />

      {/* Customer booking */}
      <rect x="28" y="36" width="210" height="448" rx="24" fill="#ffffff" stroke="#d9e0e0" />
      <rect x="108" y="50" width="50" height="6" rx="3" fill="#e3e8e8" />
      <text x="48" y="88" fontSize="10" fill="#0f766e">Customer</text>
      <text x="48" y="108" fontSize="14" fontWeight="600" fill="#111111">Book a service</text>

      <rect x="48" y="126" width="170" height="62" rx="12" fill="#f0fdfa" stroke="#c9ece8" />
      <rect x="60" y="140" width="34" height="34" rx="9" fill="#0f766e" />
      <path d="M69 158l8-7 8 7v8H69z" fill="#ffffff" />
      <text x="104" y="154" fontSize="11.5" fontWeight="600" fill="#111111">AC servicing</text>
      <text x="104" y="170" fontSize="9.5" fill="#666666">Home maintenance</text>

      <text x="48" y="216" fontSize="10.5" fontWeight="600" fill="#222222">Choose a time</text>
      {slots.map((slot, i) => {
        const x = 48 + (i % 2) * 89;
        const y = 228 + Math.floor(i / 2) * 38;
        const active = i === 1;
        return (
          <g key={slot}>
            <rect x={x} y={y} width="81" height="30" rx="8" fill={active ? "#111111" : "#ffffff"} stroke={active ? "#111111" : "#d9e0e0"} />
            <text x={x + 40.5} y={y + 19} fontSize="10.5" textAnchor="middle" fill={active ? "#ffffff" : "#444444"}>{slot}</text>
          </g>
        );
      })}

      <text x="48" y="326" fontSize="10.5" fontWeight="600" fill="#222222">Service address</text>
      <rect x="48" y="338" width="170" height="40" rx="10" fill="#f7f8f8" />
      <circle cx="66" cy="358" r="5" fill="none" stroke="#0f766e" strokeWidth="2" />
      <rect x="82" y="351" width="110" height="5" rx="2.5" fill="#c7cfcf" />
      <rect x="82" y="362" width="76" height="5" rx="2.5" fill="#dde3e3" />

      <rect x="48" y="420" width="170" height="40" rx="20" fill="#0f766e" />
      <text x="133" y="444" fontSize="11.5" fontWeight="600" textAnchor="middle" fill="#ffffff">Confirm booking</text>

      {/* Connectors */}
      <path d="M238 160h36M238 360h36" stroke="#14b8a6" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="256" cy="160" r="4" fill="#14b8a6" />
      <circle cx="256" cy="360" r="4" fill="#14b8a6" />

      {/* Provider dashboard */}
      <rect x="274" y="36" width="298" height="236" rx="16" fill="#ffffff" stroke="#d9e0e0" />
      <path d="M274 52a16 16 0 0 1 16-16h266a16 16 0 0 1 16 16v26H274z" fill="#111111" />
      <text x="292" y="62" fontSize="11.5" fontWeight="600" fill="#ffffff">Provider dashboard</text>
      <circle cx="500" cy="58" r="3.5" fill="#2dd4bf" />
      <text x="509" y="61.5" fontSize="9.5" fill="#99f6e4">Available</text>
      {jobs.map((job, i) => {
        const y = 92 + i * 58;
        return (
          <g key={job.title}>
            <rect x="290" y={y} width="266" height="48" rx="10" fill="#f7f8f8" />
            <text x="304" y={y + 21} fontSize="11" fontWeight="600" fill="#222222">{job.title}</text>
            <text x="304" y={y + 36} fontSize="9.5" fill="#777777">{job.meta}</text>
            <rect x="474" y={y + 14} width="70" height="20" rx="10" fill={job.bg} />
            <text x="509" y={y + 27.5} fontSize="9" fontWeight="600" textAnchor="middle" fill={job.tone}>{job.status}</text>
          </g>
        );
      })}

      {/* Location and status */}
      <rect x="274" y="290" width="298" height="194" rx="16" fill="#ffffff" stroke="#d9e0e0" />
      <path d="M274 306a16 16 0 0 1 16-16h266a16 16 0 0 1 16 16v114H274z" fill="#eef4f4" />
      <path d="M274 340h298M274 392h298M340 290v130M430 290v130M510 290v130" stroke="#ffffff" strokeWidth="8" />
      <path d="M340 392h90v-52h80" fill="none" stroke="#0f766e" strokeWidth="2.5" strokeDasharray="6 5" />
      <circle cx="340" cy="392" r="8" fill="#0891b2" stroke="#ffffff" strokeWidth="3" />
      <path d="M510 344c-8-10-12-15-12-21a12 12 0 0 1 24 0c0 6-4 11-12 21z" fill="#111111" />
      <circle cx="510" cy="323" r="4.5" fill="#ffffff" />
      <rect x="290" y="304" width="92" height="20" rx="10" fill="#ffffff" />
      <text x="336" y="317.5" fontSize="9" fontWeight="600" textAnchor="middle" fill="#0f766e">Service location</text>

      <text x="292" y="446" fontSize="11" fontWeight="600" fill="#222222">Booking status</text>
      <text x="554" y="446" fontSize="10" fontWeight="600" textAnchor="end" fill="#0f766e">Provider assigned</text>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={292 + i * 67} y="460" width="61" height="6" rx="3" fill={i < 2 ? "#14b8a6" : "#e3e8e8"} />
      ))}
    </svg>
  );
}

export function AssignmentPreview() {
  const providers = [
    { name: "Provider A", skill: "Electrical · Nearby", state: "Available", active: true },
    { name: "Provider B", skill: "Electrical · Nearby", state: "On a job", active: false },
    { name: "Provider C", skill: "Electrical · Next slot 15:00", state: "Later", active: false },
  ];
  return (
    <figure className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
      <div
        role="img"
        aria-label="Illustrative job assignment panel showing a service request and three providers with their availability"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold text-[#111111]">Assign a provider</span>
          <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">New request</span>
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#f7f8f8] px-4 py-3 text-xs text-[#444444]">
          <MapPin className="h-4 w-4 shrink-0 text-teal-700" />
          Wiring inspection · Customer location
        </div>
        <div className="mt-3 space-y-2">
          {providers.map((provider) => (
            <div
              key={provider.name}
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 ${
                provider.active ? "border-teal-600/40 bg-teal-50/50" : "border-[#eef1f1]"
              }`}
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#111111]">{provider.name}</p>
                <p className="text-xs text-[#666666]">{provider.skill}</p>
              </div>
              <span className={`shrink-0 text-xs font-medium ${provider.active ? "text-teal-800" : "text-[#666666]"}`}>
                {provider.state}
              </span>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-[#666666]">
        An illustrative assignment view with provider availability for a new request.
      </figcaption>
    </figure>
  );
}
