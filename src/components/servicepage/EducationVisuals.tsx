import { CheckCircle2, Circle, PlayCircle } from "lucide-react";

export function EducationHeroVisual() {
  const roles = [
    { label: "Student", detail: "Lessons and progress" },
    { label: "Educator", detail: "Content and batches" },
    { label: "Administrator", detail: "Records and reports" },
  ];

  return (
    <svg
      viewBox="0 0 600 500"
      role="img"
      aria-label="Illustrative digital learning platform showing a course lesson and module list, connected to student, educator and administrator views"
      className="h-auto w-full"
      fontFamily="inherit"
    >
      <rect width="600" height="500" rx="24" fill="#f4f7f7" />
      <rect x="30" y="28" width="540" height="300" rx="14" fill="#ffffff" stroke="#d9e0e0" />
      <path d="M30 42a14 14 0 0 1 14-14h512a14 14 0 0 1 14 14v18H30z" fill="#eef2f2" />
      {[50, 64, 78].map((x) => (
        <circle key={x} cx={x} cy="44" r="4" fill="#c7cfcf" />
      ))}
      <text x="300" y="48" fontSize="10" textAnchor="middle" fill="#666666">Learning platform</text>

      {/* Lesson player */}
      <rect x="48" y="78" width="300" height="160" rx="10" fill="#111111" />
      <circle cx="198" cy="150" r="22" fill="#14b8a6" />
      <path d="M192 139l17 11-17 11z" fill="#ffffff" />
      <rect x="64" y="216" width="268" height="4" rx="2" fill="#ffffff" fillOpacity="0.2" />
      <rect x="64" y="216" width="150" height="4" rx="2" fill="#2dd4bf" />
      <rect x="62" y="92" width="58" height="18" rx="9" fill="#ffffff" fillOpacity="0.12" />
      <text x="91" y="104.5" fontSize="9" textAnchor="middle" fill="#99f6e4">Lesson 4</text>

      <text x="48" y="262" fontSize="13" fontWeight="600" fill="#111111">Course fundamentals</text>
      <rect x="48" y="274" width="220" height="5" rx="2.5" fill="#e3e8e8" />
      <rect x="48" y="286" width="170" height="5" rx="2.5" fill="#e3e8e8" />
      <rect x="48" y="300" width="96" height="16" rx="8" fill="#ccfbf1" />
      <text x="96" y="311" fontSize="8.5" textAnchor="middle" fill="#0f766e">Continue learning</text>

      {/* Modules */}
      <text x="368" y="92" fontSize="11" fontWeight="600" fill="#222222">Course modules</text>
      {["Introduction", "Core concepts", "Practice session", "Assessment"].map((m, i) => {
        const y = 106 + i * 42;
        const done = i < 2;
        const active = i === 2;
        return (
          <g key={m}>
            <rect x="368" y={y} width="184" height="34" rx="8" fill={active ? "#f0fdfa" : "#f7f8f8"} stroke={active ? "#99e2d8" : "none"} />
            <circle cx="386" cy={y + 17} r="7" fill={done ? "#0f766e" : "#ffffff"} stroke={done ? "#0f766e" : active ? "#0f766e" : "#c7cfcf"} />
            {done && <path d={`M382.5 ${y + 17}l2.5 2.5 4.5-5`} fill="none" stroke="#ffffff" strokeWidth="1.6" />}
            <text x="402" y={y + 20.5} fontSize="10" fill="#333333">{m}</text>
          </g>
        );
      })}
      <text x="368" y="294" fontSize="9.5" fill="#666666">Course progress</text>
      <rect x="368" y="302" width="184" height="6" rx="3" fill="#e3e8e8" />
      <rect x="368" y="302" width="110" height="6" rx="3" fill="#14b8a6" />

      {/* Connections */}
      <path d="M300 328v26M115 354h370M115 354v22M300 354v22M485 354v22" fill="none" stroke="#14b8a6" strokeWidth="1.5" />
      {roles.map((role, i) => {
        const x = 30 + i * 185;
        const dark = i === 1;
        return (
          <g key={role.label}>
            <rect x={x} y="376" width="170" height="96" rx="12" fill={dark ? "#111111" : "#ffffff"} stroke={dark ? "#111111" : "#d9e0e0"} />
            <circle cx={x + 26} cy="402" r="11" fill={dark ? "#14b8a6" : "#e6f6f4"} />
            <circle cx={x + 26} cy="399" r="3.5" fill={dark ? "#ffffff" : "#0f766e"} />
            <path d={`M${x + 20} 409a6 5 0 0 1 12 0z`} fill={dark ? "#ffffff" : "#0f766e"} />
            <text x={x + 45} y="406" fontSize="11.5" fontWeight="600" fill={dark ? "#ffffff" : "#111111"}>{role.label}</text>
            <text x={x + 16} y="434" fontSize="10" fill={dark ? "#c9d1d1" : "#555555"}>{role.detail}</text>
            <rect x={x + 16} y="448" width="138" height="5" rx="2.5" fill={dark ? "#ffffff" : "#e3e8e8"} fillOpacity={dark ? 0.15 : 1} />
            <rect x={x + 16} y="448" width={70 + i * 20} height="5" rx="2.5" fill={dark ? "#2dd4bf" : "#14b8a6"} />
          </g>
        );
      })}
    </svg>
  );
}

export function BatchSchedulePreview() {
  const rows = [
    { batch: "Batch A", course: "Mathematics", time: "Morning", status: "In session" },
    { batch: "Batch B", course: "Physics", time: "Afternoon", status: "Scheduled" },
    { batch: "Batch C", course: "Chemistry", time: "Evening", status: "Scheduled" },
  ];
  return (
    <figure className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
      <div
        role="img"
        aria-label="Illustrative coaching institute schedule listing three batches with their courses, timings and session status"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-[#111111]">Today's batches</span>
          <span className="rounded-full bg-[#f1f3f3] px-3 py-1 text-xs text-[#555555]">Schedule</span>
        </div>
        <div className="mt-4 divide-y divide-[#eef1f1]">
          {rows.map((row, i) => (
            <div key={row.batch} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#222222]">
                  {row.batch} · {row.course}
                </p>
                <p className="text-xs text-[#666666]">{row.time}</p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                  i === 0 ? "bg-teal-50 text-teal-800" : "bg-[#f1f3f3] text-[#555555]"
                }`}
              >
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-[#666666]">
        An illustrative batch schedule for a coaching institute.
      </figcaption>
    </figure>
  );
}

export function StudentProgressPreview() {
  const lessons = [
    { title: "Week 1 overview", state: "done" },
    { title: "Recorded lecture", state: "done" },
    { title: "Live discussion", state: "next" },
    { title: "Module quiz", state: "todo" },
  ];
  return (
    <figure className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
      <div
        role="img"
        aria-label="Illustrative student dashboard showing completed lessons, an upcoming live discussion and a pending module quiz"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-50 text-sm font-semibold text-teal-800">
            S
          </span>
          <div>
            <p className="text-sm font-semibold text-[#111111]">Student dashboard</p>
            <p className="text-xs text-[#666666]">2 of 4 activities complete</p>
          </div>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#e3e8e8]">
          <div className="h-full w-1/2 rounded-full bg-teal-600" />
        </div>
        <ul className="mt-4 space-y-2">
          {lessons.map((lesson) => {
            const Icon = lesson.state === "done" ? CheckCircle2 : lesson.state === "next" ? PlayCircle : Circle;
            return (
              <li
                key={lesson.title}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                  lesson.state === "next" ? "bg-[#111111] text-white" : "bg-[#f7f8f8] text-[#333333]"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    lesson.state === "done" ? "text-teal-700" : lesson.state === "next" ? "text-teal-300" : "text-[#999999]"
                  }`}
                />
                {lesson.title}
              </li>
            );
          })}
        </ul>
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-[#666666]">
        An illustrative student view of course activities and progress.
      </figcaption>
    </figure>
  );
}
