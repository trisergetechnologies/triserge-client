import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import OverviewLink from "./OverviewLink";
import ServiceMenuLink from "./ServiceMenuLink";
import {
  categoryCount,
  menuFocusRing,
  serviceMenuCategories,
  SERVICES_MENU_INTRO,
  type ServiceMenuCategory,
} from "./servicesMenuData";

type Props = {
  label: string;
  className?: string;
  onNavigate: () => void;
  categories?: ServiceMenuCategory[];
};

export default function MobileServicesMenu({
  label,
  className = "",
  onNavigate,
  categories = serviceMenuCategories,
}: Props) {
  const idPrefix = useId();
  const [open, setOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${idPrefix}-mobile`}
        onClick={() => setOpen((value) => !value)}
        className={`inline-flex cursor-pointer items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-400 ${className}`}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={`h-6 w-6 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        id={`${idPrefix}-mobile`}
        hidden={!open}
        className="mt-5 overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white text-left text-[#111111]"
      >
        <div className="bg-[#f6f8f8] px-5 py-5">
          <div className="flex items-start justify-between gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
              {SERVICES_MENU_INTRO.title}
            </p>
            <OverviewLink onNavigate={onNavigate} />
          </div>
          <p className="mt-2 text-sm leading-6 text-[#666666]">{SERVICES_MENU_INTRO.description}</p>
        </div>

        {categories.map((category) => {
          const expanded = category.id === expandedId;
          const count = categoryCount(category);
          const regionId = `${idPrefix}-${category.id}`;
          return (
            <div key={category.id} className="border-t border-[#E5E5E5]">
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={regionId}
                onClick={() => setExpandedId(expanded ? null : category.id)}
                className={`relative flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left text-base font-semibold text-[#111111] transition-colors duration-200 motion-reduce:transition-none ${menuFocusRing} focus-visible:-outline-offset-2 ${
                  expanded ? "bg-teal-50/70" : "hover:bg-[#f6f8f8]"
                }`}
              >
                {expanded && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-3 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-teal-500 to-cyan-500"
                  />
                )}
                <span>{category.label}</span>
                <span className="flex items-center gap-2.5">
                  {count && (
                    <span className="text-[11px] font-medium tabular-nums text-teal-700">{count}</span>
                  )}
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 text-[#666666] transition-transform duration-200 motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`}
                  />
                </span>
              </button>
              <ul id={regionId} hidden={!expanded} className="space-y-1 px-2 py-2">
                {category.items.map((item, index) => (
                  <li key={item.title}>
                    <ServiceMenuLink item={item} index={index} onNavigate={onNavigate} />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
