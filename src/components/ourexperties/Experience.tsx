import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  EducationIllustration,
  EnterpriseIllustration,
  OnDemandIllustration,
  ProfessionalIllustration,
  RetailIllustration,
  StartupIllustration,
} from "./IndustryIllustrations";

// Point each href to its dedicated industry page once that route exists.
const FALLBACK_HREF = "/services";

const industries = [
  {
    title: "Education & EdTech",
    desc: "Build learning platforms, education portals and digital systems that simplify teaching, learning and administration.",
    Illustration: EducationIllustration,
    href: FALLBACK_HREF,
  },
  {
    title: "E-commerce & Retail",
    desc: "Create online stores, commerce platforms and integrated systems to manage products, orders and customer experiences.",
    Illustration: RetailIllustration,
    href: FALLBACK_HREF,
  },
  {
    title: "On-Demand Services",
    desc: "Develop service booking platforms, management dashboards and applications that connect customers with service providers.",
    Illustration: OnDemandIllustration,
    href: FALLBACK_HREF,
  },
  {
    title: "Startups & SaaS Businesses",
    desc: "Turn business ideas into digital products, MVPs and scalable platforms built for evolving market needs.",
    Illustration: StartupIllustration,
    href: FALLBACK_HREF,
  },
  {
    title: "Professional Services",
    desc: "Streamline business operations through custom applications, client portals and workflow automation systems.",
    Illustration: ProfessionalIllustration,
    href: FALLBACK_HREF,
  },
  {
    title: "Growing Businesses & Enterprises",
    desc: "Modernise existing systems, connect business operations and develop technology that supports organisational growth.",
    Illustration: EnterpriseIllustration,
    href: FALLBACK_HREF,
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

function getStep(track: HTMLElement) {
  const [first, second] = Array.from(track.children) as HTMLElement[];
  if (!first || !second) return track.clientWidth;
  return second.offsetLeft - first.offsetLeft;
}

export default function Experience() {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLUListElement>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startLeft: 0 });
  const [nav, setNav] = useState({ index: 0, progress: 0, visible: 1, atStart: true, atEnd: false });

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = Math.max(track.scrollWidth - track.clientWidth, 0);
    const step = getStep(track) || 1;
    const left = track.scrollLeft;
    const visible = Math.max(1, Math.round(track.clientWidth / step));
    const atEnd = left >= max - 2;
    const index = atEnd ? Math.max(industries.length - visible, 0) : Math.round(left / step);
    const progress = max ? left / max : 1;
    setNav((prev) =>
      prev.index === index &&
      prev.visible === visible &&
      prev.atEnd === atEnd &&
      Math.abs(prev.progress - progress) < 0.002
        ? prev
        : { index, progress, visible, atStart: left <= 2, atEnd },
    );
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => observer.disconnect();
  }, [update]);

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const left = Math.min(Math.max(index * getStep(track), 0), max);
    track.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const step = getStep(track);
    const position = track.scrollLeft / step;
    const target = direction > 0 ? Math.floor(position + 0.05) + 1 : Math.ceil(position - 0.05) - 1;
    scrollToIndex(target);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startLeft: event.currentTarget.scrollLeft,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const state = drag.current;
    if (!state.active) return;
    const delta = event.clientX - state.startX;
    const track = event.currentTarget;
    if (!state.moved) {
      if (Math.abs(delta) < 6) return;
      state.moved = true;
      try {
        track.setPointerCapture(event.pointerId);
      } catch {
        // Capture is optional; dragging still works without it.
      }
      track.style.scrollSnapType = "none";
      track.style.userSelect = "none";
      track.style.cursor = "grabbing";
    }
    track.scrollLeft = state.startLeft - delta;
  };

  const endDrag = (event: PointerEvent<HTMLUListElement>) => {
    const state = drag.current;
    if (!state.active) return;
    state.active = false;
    if (!state.moved) return;
    const track = event.currentTarget;
    if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
    const step = getStep(track);
    const delta = track.scrollLeft - state.startLeft;
    const startIndex = Math.round(state.startLeft / step);
    let target = Math.round(track.scrollLeft / step);
    if (target === startIndex && Math.abs(delta) > 40) target += delta > 0 ? 1 : -1;
    track.style.userSelect = "";
    track.style.cursor = "";
    scrollToIndex(target);
    window.setTimeout(() => {
      track.style.scrollSnapType = "";
      state.moved = false;
    }, reduceMotion ? 0 : 450);
  };

  const hidden = reduceMotion ? false : { opacity: 0, y: 24 };
  const visible = { opacity: 1, y: 0 };
  const lastVisible = Math.min(nav.index + nav.visible, industries.length);
  const thumb = (nav.visible / industries.length) * 100;

  const controlClass =
    "flex h-12 w-12 items-center justify-center rounded-full border border-slate-900/80 text-slate-900 transition-colors duration-300 hover:bg-slate-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 aria-disabled:cursor-not-allowed aria-disabled:border-slate-300 aria-disabled:text-slate-400 aria-disabled:hover:bg-transparent aria-disabled:hover:text-slate-400";

  return (
    <section
      aria-labelledby="industries-heading"
      className="relative z-20 -mt-8 w-full overflow-hidden rounded-t-[2rem] bg-[#0b0f14] px-3 py-12 shadow-[0_-24px_60px_rgba(0,0,0,0.25)] sm:px-8 sm:py-16 md:-mt-10 md:rounded-t-[3rem] lg:px-16 lg:py-24 xl:px-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#0d1420_0%,#0b0f14_45%,#0a1216_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_40%_at_8%_0%,rgba(20,184,166,0.22),transparent_70%),radial-gradient(ellipse_45%_40%_at_100%_35%,rgba(6,182,212,0.16),transparent_70%),radial-gradient(ellipse_50%_35%_at_20%_100%,rgba(20,184,166,0.12),transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(94,234,212,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(94,234,212,0.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,black,transparent)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/40 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px]">
        <div className="relative overflow-hidden rounded-[1.5rem] bg-[#0a0f17] shadow-[0_30px_80px_rgba(0,0,0,0.5),0_0_60px_-20px_rgba(20,184,166,0.25)] ring-1 ring-teal-200/10 md:rounded-[2rem]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[linear-gradient(180deg,#0c1422_0%,#0a0f17_55%,#080c12_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_35%_at_82%_0%,rgba(34,211,238,0.14),transparent_70%),radial-gradient(ellipse_40%_30%_at_0%_30%,rgba(20,184,166,0.12),transparent_70%),radial-gradient(ellipse_60%_20%_at_50%_45%,rgba(45,212,191,0.07),transparent_75%)]" />
            <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(148,233,224,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(148,233,224,0.7)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_70%_45%_at_70%_10%,black,transparent)]" />
            <svg
              className="absolute right-0 top-0 h-[420px] w-[640px] max-w-full text-cyan-300 opacity-[0.12] [mask-image:linear-gradient(225deg,black,transparent_75%)]"
              viewBox="0 0 640 420"
              fill="none"
              preserveAspectRatio="xMaxYMin slice"
              focusable="false"
            >
              <path
                d="M640 60H470l-40 40H300M640 140H540l-30 30H380l-40 40H220M640 250H500l-50 50H340M560 0v60M430 100v70M340 210v90M470 60V0"
                stroke="currentColor"
                strokeWidth="1"
              />
              {[
                [300, 100],
                [430, 100],
                [220, 210],
                [340, 210],
                [510, 170],
                [340, 300],
                [500, 250],
              ].map(([cx, cy]) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" fill="currentColor" />
              ))}
            </svg>
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent" />
          </div>

          <div className="relative px-5 pb-10 pt-12 sm:px-8 md:px-12 md:pb-14 md:pt-16 lg:px-16 lg:pb-16 lg:pt-20">

            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
              <motion.div
                initial={hidden}
                whileInView={visible}
                transition={{ duration: reduceMotion ? 0 : 0.7, ease }}
                viewport={{ once: true, amount: 0.4 }}
                className="lg:col-span-7"
              >
                <div className="mb-6 flex items-center gap-4">
                  <span className="h-px w-10 bg-amber-300" />
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
                    INDUSTRIES WE SERVE
                  </p>
                </div>
                <h2
                  id="industries-heading"
                  className="text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl lg:text-7xl"
                >
                  Industries &amp;{" "}
                  <span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-violet-300 bg-clip-text pr-1 font-['Source_Serif_4',Georgia,serif] font-medium italic text-transparent">
                    Expertise
                  </span>
                </h2>
              </motion.div>

              <motion.p
                initial={hidden}
                whileInView={visible}
                transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.12, ease }}
                viewport={{ once: true, amount: 0.4 }}
                className="max-w-xl font-['Source_Serif_4',Georgia,serif] text-base leading-7 text-slate-300 sm:text-lg sm:leading-8 lg:col-span-5 lg:justify-self-end"
              >
                Every industry has different challenges and opportunities. We build digital solutions around the way businesses operate, serve customers and grow.
              </motion.p>
            </div>
          </div>

          <div className="relative">
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-56 bg-white md:top-64 lg:top-72" />

            <div className="relative px-3 pb-8 sm:px-6 md:px-10 md:pb-12 lg:px-14">
              <motion.ul
                ref={trackRef}
                id="industries-track"
                aria-label="Industries we serve"
                tabIndex={0}
                onScroll={update}
                onKeyDown={onKeyDown}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onPointerLeave={(event) => {
                  if (!drag.current.moved && event.pointerType === "mouse") drag.current.active = false;
                }}
                onClickCapture={(event) => {
                  if (drag.current.moved) {
                    event.preventDefault();
                    event.stopPropagation();
                  }
                }}
                onDragStart={(event) => event.preventDefault()}
                initial={reduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-2 px-2 pb-6 pt-3 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 md:gap-5 lg:gap-6 [&::-webkit-scrollbar]:hidden"
              >
                {industries.map((industry, index) => {
                  const Illustration = industry.Illustration;
                  return (
                    <motion.li
                      key={industry.title}
                      variants={{
                        hidden: { opacity: 0, y: 28 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.6, delay: Math.min(index, 3) * 0.1, ease },
                        },
                      }}
                      className="w-[84%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3rem)/3)]"
                    >
                      <article className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-[#f3f3f1] p-5 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.35)] transition-[translate,box-shadow,border-color] duration-500 ease-out hover:border-teal-500/50 hover:shadow-[0_22px_44px_-18px_rgba(15,23,42,0.4)] motion-safe:hover:-translate-y-1 motion-reduce:transition-none sm:p-6 lg:p-7">
                        <div className="mb-5 flex h-36 items-center justify-center sm:h-40 lg:h-44">
                          <Illustration className="h-full w-full max-w-[300px] transition-[translate,scale] duration-700 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-[1.04]" />
                        </div>

                        <h3 className="text-xl font-semibold leading-snug tracking-[-0.025em] text-slate-950 lg:text-[1.4rem]">
                          {industry.title}
                        </h3>
                        <p className="mt-3 text-[0.95rem] leading-7 text-slate-600">{industry.desc}</p>

                        <div className="mt-auto pt-7">
                          <Link
                            to={industry.href}
                            draggable={false}
                            className="group/link inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-900/80 px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors duration-300 hover:bg-slate-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                          >
                            Learn More
                            <span className="sr-only"> about {industry.title}</span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-4 w-4 transition-[translate] duration-300 motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-hover/link:-translate-y-0.5"
                            />
                          </Link>
                        </div>
                      </article>
                    </motion.li>
                  );
                })}
              </motion.ul>

              <div className="mt-2 flex items-center gap-4 px-2 sm:gap-6">
                <p className="shrink-0 text-sm font-semibold tabular-nums tracking-[0.08em] text-slate-900" aria-live="polite">
                  <span className="sr-only">Showing industries </span>
                  {String(nav.index + 1).padStart(2, "0")}
                  {lastVisible > nav.index + 1 && `–${String(lastVisible).padStart(2, "0")}`}
                  <span className="text-slate-500"> / {String(industries.length).padStart(2, "0")}</span>
                </p>

                <div aria-hidden="true" className="relative h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="absolute inset-y-0 rounded-full bg-gradient-to-r from-teal-500 to-violet-500"
                    style={{ width: `${thumb}%`, left: `${nav.progress * (100 - thumb)}%` }}
                  />
                </div>

                <div className="flex shrink-0 gap-2 sm:gap-3">
                  <button
                    type="button"
                    aria-label="Previous industry"
                    aria-controls="industries-track"
                    aria-disabled={nav.atStart}
                    onClick={() => !nav.atStart && move(-1)}
                    className={controlClass}
                  >
                    <ArrowLeft aria-hidden="true" className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next industry"
                    aria-controls="industries-track"
                    aria-disabled={nav.atEnd}
                    onClick={() => !nav.atEnd && move(1)}
                    className={controlClass}
                  >
                    <ArrowRight aria-hidden="true" className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
