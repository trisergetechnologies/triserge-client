import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { focusRing } from "./styles";

export type Faq = { question: string; answer: string };

export default function FaqAccordion({ items }: { items: Faq[] }) {
  const idPrefix = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-t border-[#E5E5E5]">
      {items.map((item, index) => {
        const open = openIndex === index;
        const buttonId = `${idPrefix}-q-${index}`;
        const panelId = `${idPrefix}-a-${index}`;
        return (
          <div key={item.question} className="border-b border-[#E5E5E5]">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
                className={`group flex w-full cursor-pointer items-start justify-between gap-6 rounded py-6 text-left text-base font-semibold leading-snug tracking-[-0.015em] text-[#111111] transition-colors hover:text-teal-700 sm:text-lg ${focusRing}`}
              >
                {item.question}
                <span
                  aria-hidden="true"
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 motion-reduce:transition-none ${
                    open ? "border-teal-600 bg-teal-600 text-white" : "border-[#d4d4d4] text-[#555555]"
                  }`}
                >
                  <Plus
                    className={`h-3.5 w-3.5 transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-45" : ""}`}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!open}
              className={`grid transition-[grid-template-rows,visibility] duration-300 motion-reduce:transition-none ${
                open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-6 pr-10 text-base leading-7 text-[#555555]">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
