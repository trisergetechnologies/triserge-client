import { Fragment } from "react";
import { ArrowRight, FileText, MessageSquareText, UserCheck, Workflow } from "lucide-react";

export function AiHeroVisual() {
  const inputs = ["User questions", "Documents", "Business data"];
  const outputs = ["Responses", "Summaries", "Automated steps"];

  return (
    <svg
      viewBox="0 0 600 480"
      role="img"
      aria-label="Diagram of user questions, documents and business data flowing through an AI integration layer into responses, summaries and automated workflow steps"
      className="h-auto w-full"
      fontFamily="inherit"
    >
      <rect width="600" height="480" rx="24" fill="#f4f7f7" />
      {Array.from({ length: 11 }, (_, c) =>
        Array.from({ length: 8 }, (_, r) => (
          <circle key={`${c}-${r}`} cx={50 + c * 50} cy={65 + r * 50} r="1.3" fill="#cfd8d8" />
        )),
      )}

      {inputs.map((label, i) => {
        const y = 120 + i * 120;
        return (
          <g key={label}>
            <path d={`M170 ${y} C 215 ${y}, 205 240, 236 240`} fill="none" stroke="#14b8a6" strokeOpacity="0.55" strokeWidth="1.5" />
            <rect x="28" y={y - 26} width="142" height="52" rx="12" fill="#ffffff" stroke="#d9e0e0" />
            <circle cx="50" cy={y} r="9" fill="#e6f6f4" />
            <circle cx="50" cy={y} r="3.5" fill="#0f766e" />
            <text x="68" y={y - 2} fontSize="11.5" fontWeight="600" fill="#222222">{label}</text>
            <rect x="68" y={y + 7} width={i === 1 ? 54 : 70} height="4" rx="2" fill="#e0e6e6" />
          </g>
        );
      })}

      {outputs.map((label, i) => {
        const y = 120 + i * 120;
        return (
          <g key={label}>
            <path d={`M364 240 C 395 240, 385 ${y}, 430 ${y}`} fill="none" stroke="#06b6d4" strokeOpacity="0.6" strokeWidth="1.5" />
            <rect x="430" y={y - 26} width="142" height="52" rx="12" fill="#ffffff" stroke="#c9ece8" />
            <text x="446" y={y - 2} fontSize="11.5" fontWeight="600" fill="#222222">{label}</text>
            <rect x="446" y={y + 7} width="86" height="4" rx="2" fill="#e0e6e6" />
            <rect x="446" y={y + 7} width={40 + i * 16} height="4" rx="2" fill="#14b8a6" />
          </g>
        );
      })}

      <rect x="222" y="162" width="156" height="156" rx="32" fill="none" stroke="#14b8a6" strokeOpacity="0.3" strokeDasharray="4 5" />
      <rect x="236" y="176" width="128" height="128" rx="24" fill="#111111" />
      <g stroke="#2dd4bf" strokeWidth="1.4" fill="none">
        <path d="M276 214l24-12 24 12-24 14z" />
        <path d="M276 214v20l24 14 24-14v-20M300 228v20" strokeOpacity="0.7" />
      </g>
      {[
        [276, 214],
        [300, 202],
        [324, 214],
        [300, 228],
        [276, 234],
        [324, 234],
        [300, 248],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" fill="#5eead4" />
      ))}
      <text x="300" y="274" fontSize="11.5" fontWeight="600" textAnchor="middle" fill="#ffffff">AI integration</text>
      <text x="300" y="290" fontSize="9.5" textAnchor="middle" fill="#99f6e4">Model API</text>

      <rect x="150" y="414" width="300" height="34" rx="17" fill="#ffffff" stroke="#d9e0e0" />
      <circle cx="172" cy="431" r="4" fill="#14b8a6" />
      <text x="186" y="435" fontSize="11" fill="#444444">Connected to your application and workflows</text>
    </svg>
  );
}

export function AssistantPreview() {
  return (
    <figure className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
      <div
        role="img"
        aria-label="Illustrative AI assistant conversation in which a user asks about an internal policy and the assistant answers with a reference to a source document"
        className="space-y-3"
      >
        <div className="flex items-center gap-2 border-b border-[#eef1f1] pb-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#111111] text-teal-300">
            <MessageSquareText className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold text-[#111111]">Knowledge assistant</span>
        </div>
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-[#111111] px-4 py-2.5 text-sm leading-6 text-white">
          Where can I find our onboarding checklist?
        </p>
        <div className="max-w-[90%] rounded-2xl rounded-bl-sm bg-[#f1f6f6] px-4 py-3">
          <p className="text-sm leading-6 text-[#333333]">
            The onboarding checklist is in the HR handbook, under new starter procedures.
          </p>
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs text-teal-800">
            <FileText className="h-3.5 w-3.5" />
            Source: HR handbook
          </span>
        </div>
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-[#666666]">
        An illustrative example of an assistant that answers from connected business documents.
      </figcaption>
    </figure>
  );
}

export function WorkflowPreview() {
  const steps = [
    { label: "Document received", detail: "Invoice or form uploaded", Icon: FileText },
    { label: "AI extracts details", detail: "Key fields identified", Icon: Workflow },
    { label: "Team review", detail: "A person confirms the result", Icon: UserCheck },
  ];
  return (
    <figure>
      <div
        role="img"
        aria-label="Illustrative workflow in which a document is received, AI extracts key details and a team member reviews the result"
        className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]"
      >
        {steps.map(({ label, detail, Icon }, i) => (
          <Fragment key={label}>
            <div
              className={`flex items-center gap-4 rounded-2xl border p-5 md:flex-col md:items-start md:gap-3 lg:flex-row lg:items-center lg:gap-4 ${
                i === 1 ? "border-[#111111] bg-[#111111]" : "border-[#E5E5E5] bg-white"
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  i === 1 ? "bg-white/10 text-teal-300" : "bg-teal-50 text-teal-700"
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <span className={`block font-semibold ${i === 1 ? "text-white" : "text-[#111111]"}`}>{label}</span>
                <span className={`block text-sm ${i === 1 ? "text-[#c9d1d1]" : "text-[#666666]"}`}>{detail}</span>
              </span>
            </div>
            {i < steps.length - 1 && (
              <ArrowRight aria-hidden="true" className="mx-auto h-4 w-4 rotate-90 text-teal-700 md:rotate-0 md:self-center" />
            )}
          </Fragment>
        ))}
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-[#666666]">
        An illustrative AI-assisted workflow, with a person reviewing the extracted information.
      </figcaption>
    </figure>
  );
}
