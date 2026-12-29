import type { ReactNode } from "react";

function Phone({ x, y, w = 200, h = 400, children }: { x: number; y: number; w?: number; h?: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="30" fill="#111111" />
      <rect x="7" y="7" width={w - 14} height={h - 14} rx="24" fill="#ffffff" />
      <rect x={w / 2 - 24} y="15" width="48" height="12" rx="6" fill="#111111" />
      <text x="24" y="25" fontSize="8" fontWeight="600" fill="#111111">9:41</text>
      <rect x={w - 40} y="19" width="14" height="7" rx="2" fill="#111111" />
      {children}
      <rect x={w / 2 - 30} y={h - 17} width="60" height="3.5" rx="1.75" fill="#111111" />
    </g>
  );
}

export function MobileHeroVisual() {
  return (
    <svg
      viewBox="0 0 560 500"
      role="img"
      aria-label="Mockup of two smartphone screens from a service booking app: a home screen with services and upcoming activity, and a booking details screen with date selection and a confirm button"
      className="h-auto w-full"
      fontFamily="inherit"
    >
      <rect width="560" height="500" rx="24" fill="#f4f7f7" />
      <circle cx="280" cy="250" r="200" fill="#e6f4f3" />

      <Phone x={70} y={40}>
        <text x="22" y="56" fontSize="9" fill="#6b7575">Welcome back</text>
        <text x="22" y="74" fontSize="15" fontWeight="600" fill="#111111">Home</text>
        <circle cx="166" cy="64" r="12" fill="#ccfbf1" />
        <rect x="22" y="90" width="156" height="24" rx="12" fill="#f1f3f3" />
        <circle cx="35" cy="101.5" r="3.5" fill="none" stroke="#8a9494" strokeWidth="1.3" />
        <text x="45" y="105" fontSize="8.5" fill="#8a9494">Search services</text>

        <rect x="22" y="128" width="156" height="70" rx="14" fill="#0f766e" />
        <text x="36" y="150" fontSize="8.5" fill="#ccfbf1">Next appointment</text>
        <text x="36" y="168" fontSize="12" fontWeight="600" fill="#ffffff">Consultation</text>
        <text x="36" y="184" fontSize="8.5" fill="#ccfbf1">Tue, 10:30 AM</text>
        <circle cx="156" cy="163" r="12" fill="#ffffff" fillOpacity="0.15" />
        <path d="M153 158l5 5-5 5" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />

        <text x="22" y="220" fontSize="10" fontWeight="600" fill="#111111">Services</text>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={22 + i * 54} y="230" width="48" height="48" rx="12" fill={i === 0 ? "#ccfbf1" : "#f4f6f6"} />
            <circle cx={46 + i * 54} cy="254" r="8" fill={i === 0 ? "#14b8a6" : "#cfd8d8"} />
          </g>
        ))}

        <text x="22" y="300" fontSize="10" fontWeight="600" fill="#111111">Recent activity</text>
        {[310, 336].map((y) => (
          <g key={y}>
            <circle cx="32" cy={y + 9} r="9" fill="#eef2f2" />
            <rect x="48" y={y + 3} width="80" height="5" rx="2.5" fill="#9aa5a5" />
            <rect x="48" y={y + 12} width="56" height="4" rx="2" fill="#dfe4e4" />
          </g>
        ))}
        <path d="M14 364h172" stroke="#eef1f1" />
        {[50, 83, 117, 150].map((x, i) => (
          <circle key={x} cx={x} cy="374" r="3.5" fill={i === 0 ? "#14b8a6" : "#cfd6d6"} />
        ))}
      </Phone>

      <Phone x={290} y={64}>
        <path d="M28 50l-5 5 5 5" fill="none" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" />
        <text x="100" y="59" fontSize="11" fontWeight="600" textAnchor="middle" fill="#111111">Book service</text>

        <rect x="22" y="78" width="156" height="56" rx="12" fill="#f7f9f9" stroke="#e6ebeb" />
        <rect x="32" y="88" width="36" height="36" rx="10" fill="#ccfbf1" />
        <text x="78" y="103" fontSize="10" fontWeight="600" fill="#111111">Consultation</text>
        <rect x="78" y="111" width="70" height="5" rx="2.5" fill="#cfd6d6" />

        <text x="22" y="156" fontSize="10" fontWeight="600" fill="#111111">Select date</text>
        {["M", "T", "W", "T", "F"].map((d, i) => (
          <g key={i}>
            <rect x={22 + i * 32} y="166" width="28" height="42" rx="9" fill={i === 1 ? "#111111" : "#f4f6f6"} />
            <text x={36 + i * 32} y="182" fontSize="8" textAnchor="middle" fill={i === 1 ? "#99f6e4" : "#6b7575"}>{d}</text>
            <text x={36 + i * 32} y="198" fontSize="10" fontWeight="600" textAnchor="middle" fill={i === 1 ? "#ffffff" : "#111111"}>{12 + i}</text>
          </g>
        ))}

        <text x="22" y="232" fontSize="10" fontWeight="600" fill="#111111">Select time</text>
        {["09:00", "10:30", "12:00", "14:30"].map((t, i) => {
          const x = 22 + (i % 2) * 80;
          const y = 242 + Math.floor(i / 2) * 30;
          return (
            <g key={t}>
              <rect x={x} y={y} width="76" height="24" rx="8" fill={i === 1 ? "#ccfbf1" : "#ffffff"} stroke={i === 1 ? "#14b8a6" : "#dfe5e5"} />
              <text x={x + 38} y={y + 15.5} fontSize="9" textAnchor="middle" fill={i === 1 ? "#0f766e" : "#444444"}>{t}</text>
            </g>
          );
        })}

        <rect x="22" y="330" width="156" height="32" rx="16" fill="#14b8a6" />
        <text x="100" y="350" fontSize="10" fontWeight="600" textAnchor="middle" fill="#ffffff">Confirm booking</text>
      </Phone>
    </svg>
  );
}

const journey = [
  { label: "Sign in", kind: "signin" },
  { label: "Explore", kind: "explore" },
  { label: "Take action", kind: "action" },
  { label: "Get updates", kind: "updates" },
] as const;

export function MobileJourney() {
  return (
    <figure>
      <div
        role="img"
        aria-label="Illustration of a typical mobile app user journey: signing in, exploring content, taking an action and receiving updates"
        className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6"
      >
        {journey.map((step, i) => (
          <div key={step.kind}>
            <svg viewBox="0 0 140 220" className="mx-auto h-auto w-full max-w-[180px]" aria-hidden="true">
              <rect x="1" y="1" width="138" height="218" rx="20" fill="#ffffff" stroke="#cfd8d8" strokeWidth="2" />
              <rect x="54" y="10" width="32" height="6" rx="3" fill="#dfe5e5" />
              {step.kind === "signin" && (
                <g>
                  <circle cx="70" cy="58" r="16" fill="#ccfbf1" />
                  <rect x="20" y="92" width="100" height="18" rx="6" fill="#f4f6f6" stroke="#e0e6e6" />
                  <rect x="20" y="118" width="100" height="18" rx="6" fill="#f4f6f6" stroke="#e0e6e6" />
                  <rect x="20" y="152" width="100" height="20" rx="10" fill="#111111" />
                </g>
              )}
              {step.kind === "explore" && (
                <g>
                  <rect x="16" y="30" width="108" height="14" rx="7" fill="#f1f3f3" />
                  {[0, 1, 2, 3].map((n) => (
                    <rect key={n} x={16 + (n % 2) * 56} y={56 + Math.floor(n / 2) * 66} width="52" height="58" rx="8" fill={n === 0 ? "#ccfbf1" : "#f1f3f3"} />
                  ))}
                </g>
              )}
              {step.kind === "action" && (
                <g>
                  <rect x="16" y="30" width="108" height="60" rx="10" fill="#f0fdfa" stroke="#c9ece8" />
                  <rect x="16" y="102" width="80" height="7" rx="3.5" fill="#333333" />
                  <rect x="16" y="118" width="100" height="5" rx="2.5" fill="#d4dada" />
                  <rect x="16" y="130" width="70" height="5" rx="2.5" fill="#d4dada" />
                  <rect x="16" y="168" width="108" height="22" rx="11" fill="#14b8a6" />
                </g>
              )}
              {step.kind === "updates" && (
                <g>
                  <rect x="12" y="30" width="116" height="36" rx="10" fill="#111111" />
                  <circle cx="28" cy="48" r="7" fill="#2dd4bf" />
                  <rect x="42" y="42" width="60" height="5" rx="2.5" fill="#ffffff" />
                  <rect x="42" y="52" width="44" height="4" rx="2" fill="#8a9494" />
                  {[80, 112, 144].map((y) => (
                    <g key={y}>
                      <circle cx="26" cy={y + 10} r="8" fill="#eef2f2" />
                      <rect x="42" y={y + 5} width="70" height="5" rx="2.5" fill="#b8c1c1" />
                      <rect x="42" y={y + 14} width="50" height="4" rx="2" fill="#e3e8e8" />
                    </g>
                  ))}
                </g>
              )}
            </svg>
            <p className="mt-3 text-center text-sm font-medium text-[#333333]">
              <span className="mr-1.5 tabular-nums text-teal-700">{`0${i + 1}`}</span>
              {step.label}
            </p>
          </div>
        ))}
      </div>
      <figcaption className="mt-5 text-center text-sm text-[#666666]">
        An example mobile user journey. Each app's screens and flow are planned around its own users.
      </figcaption>
    </figure>
  );
}
