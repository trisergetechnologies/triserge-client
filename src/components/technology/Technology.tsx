import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { IconType } from "react-icons";
import { FaAws, FaCss3Alt } from "react-icons/fa";
import {
  SiAgora,
  SiClaude,
  SiDigitalocean,
  SiDocker,
  SiExpo,
  SiExpress,
  SiFirebase,
  SiFlask,
  SiFlutter,
  SiGooglecloud,
  SiGooglegemini,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiKubernetes,
  SiLinux,
  SiMongodb,
  SiMui,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiOpenai,
  SiPm2,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiRedux,
  SiShopify,
  SiSocketdotio,
  SiStrapi,
  SiSupabase,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
  SiVercel,
  SiWoocommerce,
  SiWordpress,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";

type Tech = {
  name: string;
  logo?: IconType;
  color?: string;
};

type Category = {
  name: string;
  technologies: Tech[];
};

const categories: Category[] = [
  {
    name: "Programming Languages & Web Fundamentals",
    technologies: [
      { name: "Python", logo: SiPython, color: "#4B8BBE" },
      { name: "HTML5", logo: SiHtml5, color: "#E34F26" },
      { name: "CSS3", logo: FaCss3Alt, color: "#2D8CE0" },
    ],
  },
  {
    name: "Frontend Development",
    technologies: [
      { name: "React.js", logo: SiReact, color: "#61DAFB" },
      { name: "Next.js", logo: SiNextdotjs, color: "#FFFFFF" },
      { name: "JavaScript", logo: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", logo: SiTypescript, color: "#3178C6" },
      { name: "Tailwind CSS", logo: SiTailwindcss, color: "#06B6D4" },
      { name: "Material UI", logo: SiMui, color: "#3399FF" },
      { name: "Framer Motion", logo: TbBrandFramerMotion, color: "#F5C518" },
      { name: "Redux Toolkit", logo: SiRedux, color: "#9B7BE0" },
    ],
  },
  {
    name: "Backend Development",
    technologies: [
      { name: "Node.js", logo: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", logo: SiExpress, color: "#FFFFFF" },
      { name: "Flask", logo: SiFlask, color: "#FFFFFF" },
    ],
  },
  {
    name: "Mobile App Development",
    technologies: [
      { name: "React Native", logo: SiReact, color: "#61DAFB" },
      { name: "Expo", logo: SiExpo, color: "#FFFFFF" },
      { name: "Flutter", logo: SiFlutter, color: "#47C5FB" },
    ],
  },
  {
    name: "Database & Backend Services",
    technologies: [
      { name: "MongoDB", logo: SiMongodb, color: "#47A248" },
      { name: "MySQL", logo: SiMysql, color: "#5D9CEC" },
      { name: "PostgreSQL", logo: SiPostgresql, color: "#6B8FE0" },
      { name: "Redis", logo: SiRedis, color: "#FF4438" },
      { name: "Firebase", logo: SiFirebase, color: "#FFCA28" },
      { name: "Supabase", logo: SiSupabase, color: "#3FCF8E" },
    ],
  },
  {
    name: "Cloud & Hosting",
    technologies: [
      { name: "AWS", logo: FaAws, color: "#FF9900" },
      { name: "Google Cloud Platform (GCP)", logo: SiGooglecloud, color: "#4285F4" },
      { name: "DigitalOcean", logo: SiDigitalocean, color: "#0080FF" },
      { name: "Netlify", logo: SiNetlify, color: "#00C7B7" },
      { name: "Vercel", logo: SiVercel, color: "#FFFFFF" },
    ],
  },
  {
    name: "DevOps & Infrastructure",
    technologies: [
      { name: "Docker", logo: SiDocker, color: "#2496ED" },
      { name: "Kubernetes", logo: SiKubernetes, color: "#326CE5" },
      { name: "PM2", logo: SiPm2, color: "#8B7CFF" },
      { name: "CI/CD" },
      { name: "Terraform", logo: SiTerraform, color: "#A067F0" },
      { name: "Nginx", logo: SiNginx, color: "#009639" },
      { name: "Linux", logo: SiLinux, color: "#FCC624" },
    ],
  },
  {
    name: "AI & Integrations",
    technologies: [
      { name: "OpenAI API", logo: SiOpenai, color: "#FFFFFF" },
      { name: "Claude API", logo: SiClaude, color: "#D97757" },
      { name: "Gemini API", logo: SiGooglegemini, color: "#8E75B2" },
      { name: "REST APIs" },
      { name: "GraphQL", logo: SiGraphql, color: "#E10098" },
      { name: "WebSockets" },
    ],
  },
  {
    name: "Real-Time Communication",
    technologies: [
      { name: "Agora SDK", logo: SiAgora, color: "#099DFD" },
      { name: "Socket.IO", logo: SiSocketdotio, color: "#FFFFFF" },
      { name: "Firebase Cloud Messaging", logo: SiFirebase, color: "#FFCA28" },
    ],
  },
  {
    name: "E-commerce & CMS",
    technologies: [
      { name: "WordPress", logo: SiWordpress, color: "#3A9BD5" },
      { name: "WooCommerce", logo: SiWoocommerce, color: "#B48AC9" },
      { name: "Shopify", logo: SiShopify, color: "#95BF47" },
      { name: "Strapi", logo: SiStrapi, color: "#6B6BFF" },
    ],
  },
];

const DEFAULT_CATEGORY = categories.findIndex((category) => category.name === "Frontend Development");
const ease = [0.22, 1, 0.36, 1] as const;
const pad = (index: number) => String(index + 1).padStart(2, "0");

export default function Technology() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(DEFAULT_CATEGORY);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[DEFAULT_CATEGORY] as HTMLElement | undefined;
    if (!list || !item || list.scrollWidth <= list.clientWidth) return;
    list.scrollLeft = item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2;
  }, []);

  const select = (index: number, focus = false) => {
    setActive(index);
    const button = buttons.current[index];
    const list = listRef.current;
    if (!button || !list) return;
    if (focus) button.focus({ preventScroll: true });
    if (list.scrollWidth > list.clientWidth) {
      const item = button.closest("li") as HTMLElement;
      list.scrollTo({
        left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = categories.length - 1;
    const targets: Record<string, number> = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowRight: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    select(targets[event.key], true);
  };

  const current = categories[active];
  const hidden = reduceMotion ? false : { opacity: 0, y: 20 };
  const visible = { opacity: 1, y: 0 };

  return (
    <section
      aria-labelledby="technology-heading"
      className="relative w-full overflow-hidden bg-[#0a0f17] px-4 py-20 text-white sm:px-6 md:py-28 lg:px-8 lg:py-32 xl:px-12 2xl:px-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_10%_0%,rgba(20,184,166,0.12),transparent_70%),radial-gradient(ellipse_45%_40%_at_100%_80%,rgba(6,182,212,0.08),transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.04] [background-image:linear-gradient(rgba(148,233,224,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(148,233,224,0.7)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={hidden}
          whileInView={visible}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease }}
          viewport={{ once: true, amount: 0.3 }}
          className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12"
        >
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-teal-400" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-400">OUR TECHNOLOGY</p>
            </div>
            <h2
              id="technology-heading"
              className="text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Technology That Powers{" "}
              <span className="font-['Source_Serif_4',Georgia,serif] font-medium italic text-teal-300">
                Digital Innovation
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8 lg:col-span-5 lg:justify-self-end">
            We use modern technologies and proven engineering practices to build reliable, scalable and business-focused digital solutions. Our technology choices are guided by project requirements, performance, security and long-term flexibility.
          </p>
        </motion.div>

        <motion.div
          initial={hidden}
          whileInView={visible}
          transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.1, ease }}
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid gap-6 md:mt-16 md:grid-cols-12 md:gap-6 lg:mt-20 lg:gap-10"
        >
          <ul
            ref={listRef}
            aria-label="Technology categories"
            className="relative -mx-4 flex gap-2 overflow-x-auto overscroll-x-contain px-4 py-1 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:col-span-5 md:mx-0 md:flex-col md:gap-0 md:overflow-visible md:border-t md:border-white/10 md:p-0 lg:col-span-5 [&::-webkit-scrollbar]:hidden"
          >
            {categories.map((category, index) => {
              const isActive = index === active;
              return (
                <li key={category.name} className="shrink-0 md:border-b md:border-white/10">
                  <h3 className="m-0 text-sm font-medium md:text-base lg:text-lg">
                    <button
                      ref={(node) => {
                        buttons.current[index] = node;
                      }}
                      id={`tech-category-${index}`}
                      type="button"
                      aria-expanded={isActive}
                      aria-controls="technology-panel"
                      onClick={() => select(index)}
                      onKeyDown={(event) => onKeyDown(event, index)}
                      className={`group relative flex min-h-11 w-full cursor-pointer items-center gap-3 whitespace-nowrap rounded-full border px-4 py-2.5 text-left tracking-[-0.015em] transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-300 motion-reduce:transition-none md:whitespace-normal md:rounded-none md:border-0 md:px-4 md:py-3.5 lg:gap-5 lg:px-5 lg:py-4 ${
                        isActive
                          ? "border-teal-400/60 bg-teal-400/10 text-white md:bg-gradient-to-r md:from-teal-400/[0.12] md:to-transparent"
                          : "border-white/15 text-slate-400 hover:border-white/30 hover:text-white md:hover:bg-white/[0.03]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-y-0 left-0 hidden w-0.5 bg-teal-400 transition-opacity duration-300 md:block ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        data-index={pad(index)}
                        className={`text-xs font-medium tabular-nums tracking-[0.12em] before:content-[attr(data-index)] ${
                          isActive ? "text-teal-300" : "text-slate-500 group-hover:text-slate-300"
                        }`}
                      />
                      <span className="flex-1">{category.name}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className={`hidden h-4 w-4 shrink-0 transition-[opacity,translate] duration-300 motion-reduce:transition-none md:block ${
                          isActive
                            ? "text-teal-300 opacity-100"
                            : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                        }`}
                      />
                    </button>
                  </h3>
                </li>
              );
            })}
          </ul>

          <div
            id="technology-panel"
            role="region"
            aria-labelledby={`tech-category-${active}`}
            aria-live="polite"
            className="relative min-h-[560px] overflow-hidden rounded-2xl border border-white/10 bg-[#0e1520] p-5 sm:p-7 md:col-span-7 md:min-h-[630px] lg:min-h-0 lg:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_100%_0%,rgba(34,211,238,0.07),transparent_70%)]"
            />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.name}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                transition={{ duration: reduceMotion ? 0 : 0.22, ease }}
                className="relative"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-5">
                  <p className="text-lg font-semibold tracking-[-0.02em] text-white lg:text-2xl">{current.name}</p>
                  <span aria-hidden="true" className="text-xs font-medium tabular-nums tracking-[0.12em] text-teal-300">
                    {pad(active)} / {pad(categories.length - 1)}
                  </span>
                </div>

                <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-2 lg:mt-8 lg:grid-cols-3">
                  {current.technologies.map(({ name, logo: Logo, color }) => (
                    <li
                      key={name}
                      className="flex min-h-24 min-w-0 flex-col justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 transition-colors duration-300 hover:border-teal-300/30 hover:bg-white/[0.045] motion-reduce:transition-none sm:min-h-28 sm:p-5"
                    >
                      {Logo ? (
                        <Logo aria-hidden="true" focusable="false" className="h-7 w-7 sm:h-8 sm:w-8 lg:h-9 lg:w-9" style={{ color }} />
                      ) : (
                        <span aria-hidden="true" className="mt-1 h-px w-8 bg-teal-400" />
                      )}
                      <span className="text-sm font-medium leading-snug text-slate-100 sm:text-base">{name}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
