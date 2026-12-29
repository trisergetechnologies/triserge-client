import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { body, CONTACT_HREF, container, focusRing, h2, sectionSpacing, WORK_HREF } from "./styles";

export type Crumb = { label: string; href: string };

export function ServicePageShell({ children }: { children: ReactNode }) {
  return (
    <main className="overflow-x-clip bg-white text-[#111111] selection:bg-teal-500/30">
      {/* Keeps the transparent site header readable above a light page. */}
      <div aria-hidden="true" className="h-26 bg-[#050505] md:h-[146px]" />
      {children}
    </main>
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once: true, amount: 0.15 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#666666]">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="font-medium text-[#111111]">
                  {item.label}
                </span>
              ) : (
                <>
                  <Link to={item.href} className={`rounded transition-colors hover:text-teal-700 ${focusRing}`}>
                    {item.label}
                  </Link>
                  <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-[#999999]" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <span aria-hidden="true" className="h-px w-10 shrink-0 bg-teal-600" />
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">{children}</p>
    </div>
  );
}

const button = `group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors duration-300 motion-reduce:transition-none sm:w-auto sm:text-base ${focusRing}`;
const arrow = "h-4 w-4 shrink-0 transition-[translate] duration-300 motion-safe:group-hover:translate-x-1";

export function ProjectActions({
  className = "",
  primaryLabel = "Discuss Your Project",
}: {
  className?: string;
  primaryLabel?: string;
}) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 ${className}`}>
      <Link
        to={CONTACT_HREF}
        className={`${button} border-[#111111] bg-[#111111] text-white hover:border-teal-700 hover:bg-teal-700`}
      >
        {primaryLabel}
        <ArrowRight aria-hidden="true" className={arrow} />
      </Link>
      <Link
        to={WORK_HREF}
        className={`${button} border-[#111111]/30 bg-white text-[#111111] hover:border-teal-700 hover:text-teal-700`}
      >
        Explore Our Work
        <ArrowRight aria-hidden="true" className={arrow} />
      </Link>
    </div>
  );
}

export function Section({
  id,
  children,
  muted = false,
}: {
  id: string;
  children: ReactNode;
  muted?: boolean;
}) {
  return (
    <section
      aria-labelledby={id}
      className={`${sectionSpacing} border-t border-[#E5E5E5] ${muted ? "bg-[#f7f8f8]" : "bg-white"}`}
    >
      <div className={container}>{children}</div>
    </section>
  );
}

export function SectionHeader({ id, heading, intro }: { id: string; heading: string; intro?: string }) {
  return (
    <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-14">
      <h2 id={id} className={`${h2} ${intro ? "lg:col-span-7" : "lg:col-span-9"}`}>
        {heading}
      </h2>
      {intro && <p className={`${body} lg:col-span-5`}>{intro}</p>}
    </Reveal>
  );
}
