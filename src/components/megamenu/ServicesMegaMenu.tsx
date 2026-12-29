import { useCallback, useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLocation } from "react-router-dom";
import CategorySidebar from "./CategorySidebar";
import ServiceGrid from "./ServiceGrid";
import { serviceMenuCategories, type ServiceMenuCategory } from "./servicesMenuData";

type Props = {
  label: string;
  className?: string;
  categories?: ServiceMenuCategory[];
};

const CLOSE_DELAY = 160;

export default function ServicesMegaMenu({
  label,
  className = "",
  categories = serviceMenuCategories,
}: Props) {
  const idPrefix = useId();
  const reduceMotion = useReducedMotion();
  const { key: locationKey } = useLocation();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "");
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const openedByHover = useRef(false);

  const clearTimer = () => window.clearTimeout(closeTimer.current);

  const close = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    openedByHover.current = false;
    setOpen(false);
  }, []);

  useEffect(() => close, [close]);

  useEffect(() => {
    close();
  }, [locationKey, close]);

  useEffect(() => {
    if (!open) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const focusInside = rootRef.current?.contains(document.activeElement);
      close();
      if (focusInside) triggerRef.current?.focus();
    };
    const handlePointerDown = (event: globalThis.PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };

    document.addEventListener("keydown", handleKey);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open, close]);

  const handleEnter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    clearTimer();
    if (!open) {
      openedByHover.current = true;
      setOpen(true);
    }
  };

  const handleLeave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || !openedByHover.current) return;
    clearTimer();
    closeTimer.current = window.setTimeout(close, CLOSE_DELAY);
  };

  const handleClick = () => {
    clearTimer();
    if (open && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    if (open) close();
    else setOpen(true);
  };

  const panelId = `${idPrefix}-menu`;

  return (
    <div
      ref={rootRef}
      className="flex"
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      onBlur={(event) => {
        const next = event.relatedTarget as Node | null;
        if (next && !event.currentTarget.contains(next)) close();
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={handleClick}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown") return;
          event.preventDefault();
          clearTimer();
          openedByHover.current = false;
          setOpen(true);
          requestAnimationFrame(() =>
            document.getElementById(`${idPrefix}-tab-${activeId}`)?.focus(),
          );
        }}
        className={`inline-flex cursor-pointer items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-400 ${className}`}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={`h-3 w-3 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            initial={reduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="pointer-events-none absolute inset-x-0 top-full px-4 pt-2 sm:px-6 lg:px-8"
          >
            <div className="pointer-events-auto mx-auto grid max-h-[calc(100dvh-10.5rem)] max-w-7xl grid-cols-[15rem_minmax(0,1fr)] grid-rows-[minmax(0,1fr)] overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white text-[#111111] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] lg:grid-cols-[17rem_minmax(0,1fr)]">
              <CategorySidebar
                idPrefix={idPrefix}
                categories={categories}
                activeId={activeId}
                onSelect={setActiveId}
              />
              <div className="grid min-h-0 overflow-y-auto overscroll-contain">
                {categories.map((category) => {
                  const active = category.id === activeId;
                  return (
                    <div
                      key={category.id}
                      id={`${idPrefix}-panel-${category.id}`}
                      role="tabpanel"
                      aria-labelledby={`${idPrefix}-tab-${category.id}`}
                      inert={!active}
                      className={`[grid-area:1/1] transition-opacity duration-200 motion-reduce:transition-none ${
                        active ? "visible opacity-100" : "invisible opacity-0"
                      }`}
                    >
                      <ServiceGrid category={category} onNavigate={close} />
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
