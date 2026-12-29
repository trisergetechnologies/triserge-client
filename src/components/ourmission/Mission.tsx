import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  AiIllustration,
  CustomSoftwareIllustration,
  EcommerceIllustration,
  MobileAppIllustration,
  SaasIllustration,
  WebAppIllustration,
} from "./ServiceIllustrations";

const services = [
  {
    title: "Custom Software Development",
    desc: "Custom software built around your workflows, requirements and business objectives.",
    Illustration: CustomSoftwareIllustration,
    surface: "from-[#06201f] via-[#082a2c] to-[#0a1a1f]",
    hoverGlow: "from-teal-400/25 via-cyan-400/10 to-transparent",
    accent: "text-teal-300",
    bar: "from-teal-300 to-sky-400",
    hover: "hover:border-teal-300/40 hover:shadow-[0_28px_60px_-12px_rgba(13,148,136,0.45)]",
  },
  {
    title: "Web Application Development",
    desc: "High-performance, scalable, and modern web applications tailored to your business needs.",
    Illustration: WebAppIllustration,
    surface: "from-[#0a1428] via-[#0d1c36] to-[#08101f]",
    hoverGlow: "from-cyan-400/25 via-blue-500/10 to-transparent",
    accent: "text-cyan-300",
    bar: "from-cyan-300 to-blue-500",
    hover: "hover:border-cyan-300/40 hover:shadow-[0_28px_60px_-12px_rgba(8,145,178,0.45)]",
  },
  {
    title: "Mobile App Development",
    desc: "Cross-platform mobile apps with performance, scalability, and UX in mind.",
    Illustration: MobileAppIllustration,
    surface: "from-[#15171c] via-[#1b1d24] to-[#111216]",
    hoverGlow: "from-violet-400/25 via-indigo-500/10 to-transparent",
    accent: "text-violet-300",
    bar: "from-violet-300 to-indigo-500",
    hover: "hover:border-violet-300/40 hover:shadow-[0_28px_60px_-12px_rgba(99,102,241,0.45)]",
  },
  {
    title: "SaaS Development",
    desc: "Scalable SaaS platforms that help businesses streamline operations and grow their digital products.",
    Illustration: SaasIllustration,
    surface: "from-[#0a1428] via-[#0c1d33] to-[#0a1222]",
    hoverGlow: "from-cyan-400/25 via-violet-500/10 to-transparent",
    accent: "text-cyan-300",
    bar: "from-cyan-400 to-violet-500",
    hover: "hover:border-cyan-300/40 hover:shadow-[0_28px_60px_-12px_rgba(79,70,229,0.45)]",
  },
  {
    title: "E-commerce Development",
    desc: "Robust online stores with seamless checkout and scalable architecture.",
    Illustration: EcommerceIllustration,
    surface: "from-[#072326] via-[#0a2d33] to-[#08181c]",
    hoverGlow: "from-sky-400/25 via-indigo-500/10 to-transparent",
    accent: "text-sky-300",
    bar: "from-sky-400 to-indigo-500",
    hover: "hover:border-sky-300/40 hover:shadow-[0_28px_60px_-12px_rgba(14,116,144,0.45)]",
  },
  {
    title: "AI-Powered Solutions",
    desc: "Custom AI tools, chatbots, and automation systems to streamline operations.",
    Illustration: AiIllustration,
    surface: "from-[#16171b] via-[#1c1c23] to-[#111116]",
    hoverGlow: "from-violet-400/25 via-teal-400/10 to-transparent",
    accent: "text-violet-300",
    bar: "from-violet-400 to-teal-400",
    hover: "hover:border-violet-300/40 hover:shadow-[0_28px_60px_-12px_rgba(124,58,237,0.4)]",
  },
];

export default function Mission() {
  const reduceMotion = useReducedMotion();
  const hidden = reduceMotion ? false : { opacity: 0, y: 24 };
  const visible = { opacity: 1, y: 0 };

  return (
    <section
      aria-labelledby="what-we-build-heading"
      className="relative z-10 -mt-8 w-full overflow-hidden rounded-t-[2rem] bg-[#f6f6f3] px-4 py-20 text-slate-900 shadow-[0_-24px_60px_rgba(0,0,0,0.35)] sm:px-6 md:-mt-10 md:rounded-t-[3rem] md:py-28 lg:px-8 lg:py-32 xl:px-12 2xl:px-16"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(45,212,191,0.12),transparent_32%),radial-gradient(circle_at_90%_92%,rgba(99,102,241,0.08),transparent_30%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={hidden}
          whileInView={visible}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col gap-6 border-b border-slate-900/10 pb-10 md:flex-row md:items-end md:justify-between md:pb-12"
        >
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-teal-600" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
                Our Services
              </p>
            </div>

            <h2
              id="what-we-build-heading"
              className="text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-slate-950 sm:text-5xl md:text-6xl lg:text-7xl"
            >
              What We{" "}
              <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-indigo-600 bg-clip-text pr-1 font-['Source_Serif_4',Georgia,serif] font-medium italic text-transparent">
                Build
              </span>
            </h2>
          </div>

          <p
            aria-hidden="true"
            className="hidden text-right font-['Source_Serif_4',Georgia,serif] text-5xl font-normal tracking-tight text-slate-300 md:block lg:text-6xl"
          >
            01—06
          </p>
        </motion.div>

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-14 md:gap-6 lg:grid-cols-3 lg:gap-7">
          {services.map((service, index) => {
            const Illustration = service.Illustration;
            const headingId = `service-card-${index}`;

            return (
              <motion.li
                key={service.title}
                initial={hidden}
                whileInView={visible}
                transition={{
                  duration: reduceMotion ? 0 : 0.65,
                  delay: reduceMotion ? 0 : (index % 3) * 0.1 + Math.floor(index / 3) * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                viewport={{ once: true, amount: 0.2 }}
                className="h-full"
              >
                <article
                  className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br ${service.surface} p-4 text-white shadow-[0_18px_40px_-16px_rgba(15,23,42,0.45)] transition-[transform,box-shadow,border-color,translate] duration-500 ease-out hover:-translate-y-1.5 has-[:focus-visible]:-translate-y-1.5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-teal-600 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:has-[:focus-visible]:translate-y-0 sm:p-5 ${service.hover}`}
                >
                  <div
                    className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100 ${service.hoverGlow}`}
                  />
                  <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

                  <div className="relative overflow-hidden rounded-[1.25rem] bg-black/25 ring-1 ring-inset ring-white/10">
                    <Illustration className="block aspect-[320/190] w-full transition-[translate,scale] duration-700 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-[1.05] motion-safe:group-has-[:focus-visible]:scale-[1.05]" />
                    <span
                      aria-hidden="true"
                      className={`absolute left-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-semibold tracking-[0.2em] backdrop-blur-sm ${service.accent}`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-1 pb-1 pt-6 sm:px-2">
                    <div className="flex items-start justify-between gap-4">
                      <h3
                        id={headingId}
                        className="text-xl font-semibold leading-snug tracking-[-0.025em] text-white xl:text-[1.4rem]"
                      >
                        <Link
                          to="/services"
                          aria-describedby={`${headingId}-desc`}
                          className="outline-none after:absolute after:inset-0 after:z-10 after:rounded-[1.75rem] after:content-['']"
                        >
                          {service.title}
                        </Link>
                      </h3>
                      <span
                        aria-hidden="true"
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-[transform,background-color,border-color,translate] duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 group-hover:border-white/30 group-hover:bg-white/10 motion-safe:group-has-[:focus-visible]:translate-x-0.5 motion-safe:group-has-[:focus-visible]:-translate-y-0.5 motion-reduce:transition-none ${service.accent}`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <p
                      id={`${headingId}-desc`}
                      className="mt-3 text-[0.95rem] leading-7 text-slate-300"
                    >
                      {service.desc}
                    </p>

                    <div aria-hidden="true" className="mt-auto pt-6">
                      <div className="h-px w-full bg-white/10">
                        <div
                          className={`h-px w-10 bg-gradient-to-r transition-[width] duration-500 group-hover:w-full group-has-[:focus-visible]:w-full motion-reduce:transition-none ${service.bar}`}
                        />
                      </div>
                    </div>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
