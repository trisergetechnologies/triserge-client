import type { KeyboardEvent } from "react";
import {
  categoryCount,
  SERVICES_MENU_INTRO,
  type ServiceMenuCategory,
} from "./servicesMenuData";

type Props = {
  idPrefix: string;
  categories: ServiceMenuCategory[];
  activeId: string;
  onSelect: (id: string) => void;
};

export default function CategorySidebar({ idPrefix, categories, activeId, onSelect }: Props) {
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = categories.findIndex((category) => category.id === activeId);
    const last = categories.length - 1;
    const next = {
      ArrowDown: current === last ? 0 : current + 1,
      ArrowUp: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;

    event.preventDefault();
    const { id } = categories[next];
    onSelect(id);
    document.getElementById(`${idPrefix}-tab-${id}`)?.focus();
  };

  return (
    <div className="min-h-0 overflow-y-auto overscroll-contain bg-black px-4 py-7 lg:px-5">
      <div className="px-3">
        <p className="text-2xl font-semibold tracking-[-0.04em] text-white">
          {SERVICES_MENU_INTRO.title}
        </p>
        <p className="mt-2 text-sm leading-6 text-white/80">{SERVICES_MENU_INTRO.description}</p>
      </div>

      <div
        role="tablist"
        aria-label="Service categories"
        aria-orientation="vertical"
        onKeyDown={handleKeyDown}
        className="mt-6 flex flex-col gap-1"
      >
        {categories.map((category) => {
          const active = category.id === activeId;
          const count = categoryCount(category);
          return (
            <button
              key={category.id}
              id={`${idPrefix}-tab-${category.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${idPrefix}-panel-${category.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => onSelect(category.id)}
              className={`relative flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-4 py-3 text-left text-[15px] leading-snug transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 ${
                active
                  ? "bg-white/10 font-semibold text-white ring-1 ring-inset ring-white/10"
                  : "font-medium text-white hover:bg-white/5"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-y-2.5 left-0 w-[3px] rounded-full bg-gradient-to-b from-teal-400 to-cyan-400 transition-opacity duration-200 motion-reduce:transition-none ${
                  active ? "opacity-100" : "opacity-0"
                }`}
              />
              <span>{category.label}</span>
              {count && (
                <span
                  className={`text-[11px] font-medium tabular-nums ${active ? "text-teal-400" : "text-white/70"}`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
