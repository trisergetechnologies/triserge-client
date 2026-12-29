import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ImageIcon } from "lucide-react";
import { Link } from "react-router-dom";

type Project = {
  name: string;
  category: string;
  description?: string;
  /** Path to an approved project screenshot, e.g. "/projects/colio.webp". */
  image: string | null;
  /** Verified case-study route or destination. */
  href: string | null;
};

const projects: Project[] = [
  {
    name: "Zaykaur",
    category: "E-Commerce Platform",
    description:
      "A complete e-commerce marketplace and platform build on modern stack and scalable architecture.",
    image: null,
    href: null,
  },
  {
    name: "UK Trade",
    category: "Investment Platform",
    description:
      "A digital platform connecting customers with service professionals and simplifying home service discovery and booking.",
    image: null,
    href: null,
  },
  {
    name: "Aiwedia",
    category: "AI-Powered Digital Platform",
    description:
      "An AI-powered digital platform bringing intelligent capabilities together in a unified digital experience.",
    image: null,
    href: null,
  },
  {
    name: "Hommywell",
    category: "Digital Commerce Project",
    description:
      "A digital commerce platform focused on online shopping experiences and modern retail operations.",
    image: null,
    href: null,
  },
  { name: "Aixellabs", 
    category: "Restaurant Management Software", 
    description:
      "Software for restaurant businesses to manage order, menu, catalogs, billing and much more.",
    image: null, href: null },
  { name: "Autokit", 
    category: "Chat Automation Platform", 
    description:
      "A digital platform for multiple business to build close relationship with customers on whatsapp, google, instagram and other social media platform.",
    image: null, href: null },
];

const ALL_PROJECTS_HREF: string | null = null;

const FLOATING_QUERY = "(hover: hover) and (pointer: fine) and (min-width: 1024px)";
const ease = [0.22, 1, 0.36, 1] as const;

const rowGrid =
  "grid grid-cols-[2rem_minmax(0,1fr)_1.5rem] items-center gap-x-3 gap-y-1.5 sm:gap-x-5 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)_1.75rem] lg:grid-cols-[4rem_minmax(0,1fr)_minmax(0,320px)_minmax(0,0.9fr)_2rem] lg:gap-x-8";

function ProjectImage({ project }: { project: Project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.name} screenshot`}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`${project.name} screenshot placeholder`}
      className="flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-[#bdbdbd] bg-[#f5f5f4] px-4 text-center"
    >
      <ImageIcon aria-hidden="true" className="h-5 w-5 text-[#888888]" />
      <span className="text-sm font-semibold text-[#111111]">{project.name}</span>
      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#666666]">
        Screenshot placeholder
      </span>
    </div>
  );
}

export default function ClientsSlider() {
  const reduceMotion = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [floating, setFloating] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [previewTop, setPreviewTop] = useState(0);

  useEffect(() => {
    const query = window.matchMedia(FLOATING_QUERY);
    const sync = () => {
      setFloating(query.matches);
      setHovered(null);
      setExpanded(null);
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const active = floating ? (hovered ?? expanded) : expanded;

  useEffect(() => {
    if (!floating || active === null) return;
    const row = listRef.current?.children[active] as HTMLElement | undefined;
    const height = previewRef.current?.offsetHeight ?? 0;
    if (row) setPreviewTop(row.offsetTop + row.offsetHeight / 2 - height / 2);
  }, [active, floating]);

  const hidden = reduceMotion ? false : { opacity: 0, y: 18 };
  const visible = { opacity: 1, y: 0 };

  return (
    <section
      aria-labelledby="our-work-heading"
      className="relative w-full overflow-x-clip bg-white px-4 py-20 text-[#111111] sm:px-6 md:py-28 lg:px-8 lg:py-32 xl:px-12 2xl:px-16"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={hidden}
          whileInView={visible}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-10 bg-[#D93D1A]" />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#111111]">OUR WORK</p>
              </div>
              <h2
                id="our-work-heading"
                className="text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-[#111111] sm:text-5xl md:text-6xl lg:text-7xl"
              >
                Ideas Turned Into{" "}
                <span className="font-['Source_Serif_4',Georgia,serif] font-medium italic">
                  Digital Experiences
                </span>
              </h2>
            </div>

            <div className="max-w-xl space-y-4 text-base leading-7 text-[#555555] sm:text-lg sm:leading-8 lg:col-span-5 lg:justify-self-end">
              <p>We bring business ideas to life through thoughtful design and custom software development.</p>
              <p>
                Explore our work across web applications, mobile apps, SaaS platforms and digital products. Every project reflects our approach to solving real business challenges through technology.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mt-16 md:mt-24">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#555555]">
            FEATURED PROJECTS
          </p>

          <div className="relative">
            <ol
              ref={listRef}
              className="relative border-t border-[#E5E5E5]"
              onPointerLeave={() => {
                setHovered(null);
                if (floating) setExpanded(null);
              }}
            >
              {projects.map((project, index) => {
                const isActive = active === index;
                const isOpen = expanded === index;
                const panelId = `project-preview-${index}`;
                const descId = `project-desc-${index}`;
                const controlClass =
                  "cursor-pointer text-left outline-none after:absolute after:inset-0 after:z-[1] after:content-['']";

                return (
                  <motion.li
                    key={project.name}
                    initial={hidden}
                    whileInView={visible}
                    transition={{
                      duration: reduceMotion ? 0 : 0.55,
                      delay: reduceMotion ? 0 : index * 0.08,
                      ease,
                    }}
                    viewport={{ once: true, amount: 0.3 }}
                    onPointerEnter={(event) => {
                      if (floating && event.pointerType === "mouse") setHovered(index);
                    }}
                    onFocus={(event) => {
                      if (floating && event.target.matches(":focus-visible")) setHovered(index);
                    }}
                    onBlur={() => {
                      setHovered((current) => (current === index ? null : current));
                      if (floating) setExpanded((current) => (current === index ? null : current));
                    }}
                    className="relative border-b border-[#E5E5E5] has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 has-[:focus-visible]:outline-[#D93D1A]"
                  >
                    <div className={`${rowGrid} py-7 md:py-9 lg:py-11`}>
                      <span
                        aria-hidden="true"
                        className="self-center text-xs font-medium tabular-nums tracking-[0.12em] text-[#888888] sm:text-sm"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3
                        className={`text-3xl font-semibold leading-tight tracking-[-0.04em] transition-colors duration-300 motion-reduce:transition-none sm:text-4xl lg:text-5xl xl:text-6xl ${
                          isActive ? "text-teal-400" : "text-[#111111]"
                        }`}
                      >
                        {project.href ? (
                          <Link to={project.href} aria-describedby={descId} className={controlClass}>
                            {project.name}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            aria-expanded={floating ? isActive : isOpen}
                            aria-controls={floating ? "project-floating-preview" : panelId}
                            aria-describedby={descId}
                            onClick={(event) => {
                              if (floating) {
                                if (event.detail > 0) return;
                                setHovered(null);
                                setExpanded(isActive ? null : index);
                              } else {
                                setExpanded(isOpen ? null : index);
                              }
                            }}
                            onKeyDown={(event) => {
                              if (event.key === "Escape") {
                                setExpanded(null);
                                setHovered(null);
                              }
                            }}
                            className={controlClass}
                          >
                            {project.name}
                          </button>
                        )}
                      </h3>

                      <span aria-hidden="true" className="hidden lg:block" />

                      <div
                        id={descId}
                        className="col-start-2 row-start-2 text-sm leading-6 text-[#555555] sm:text-base md:col-start-3 md:row-start-1 lg:col-start-4 lg:text-lg"
                      >
                        <h4 className="m-0 text-[length:inherit] font-normal text-black font-semibold leading-[inherit]">
                          {project.category}
                        </h4>
                        {project.description && <p>{project.description}</p>}
                      </div>

                      <ArrowUpRight
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className={`col-start-3 row-start-1 h-6 w-6 justify-self-end transition-[color,translate] duration-300 motion-reduce:transition-none md:col-start-4 lg:col-start-5 lg:h-7 lg:w-7 ${
                          isActive
                            ? "text-[#D93D1A] motion-safe:translate-x-0.5 motion-safe:-translate-y-0.5"
                            : "text-[#111111]"
                        }`}
                      />
                    </div>

                    {!floating && (
                      <div id={panelId} className="relative z-10">
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={reduceMotion ? { opacity: 0, height: 0 } : { opacity: 0, height: 0 }}
                              transition={{ duration: reduceMotion ? 0 : 0.3, ease }}
                              className="overflow-hidden"
                            >
                              <div className="pb-7 pl-11 sm:pl-13 md:pl-17">
                                <div className="aspect-[16/10] w-full max-w-md overflow-hidden rounded-sm shadow-[0_10px_30px_-12px_rgba(0,0,0,0.25)]">
                                  <ProjectImage project={project} />
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </motion.li>
                );
              })}
            </ol>

            {floating && (
              <div
                aria-hidden={active === null}
                className={`${rowGrid} pointer-events-none absolute inset-0 z-10 items-start`}
              >
                <motion.div
                  ref={previewRef}
                  id="project-floating-preview"
                  initial={false}
                  animate={{ y: previewTop }}
                  transition={{ duration: reduceMotion ? 0 : 0.45, ease }}
                  className="relative col-start-3 aspect-[16/10] w-full"
                >
                  <AnimatePresence>
                    {active !== null && (
                      <motion.div
                        key={projects[active].name}
                        initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -6 }}
                        transition={{ duration: reduceMotion ? 0 : 0.3, ease }}
                        className="absolute inset-0 overflow-hidden rounded-sm bg-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.3)]"
                      >
                        <ProjectImage project={projects[active]} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            )}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 md:mt-16">
            {ALL_PROJECTS_HREF ? (
              <Link
                to={ALL_PROJECTS_HREF}
                className="group inline-flex min-h-11 items-center gap-2 border-b border-[#111111] text-base font-semibold text-[#111111] transition-colors duration-300 hover:border-[#D93D1A] hover:text-teal-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D93D1A]"
              >
                Explore All Projects
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-[translate] duration-300 motion-safe:group-hover:translate-x-1" />
              </Link>
            ) : (
              <>
                <span
                  role="link"
                  aria-disabled="true"
                  data-placeholder="projects-page"
                  className="inline-flex min-h-11 cursor-not-allowed items-center gap-2 border-b border-[#111111] text-base font-semibold text-[#111111]"
                >
                  Explore All Projects
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </span>
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#666666]">
                  Coming soon
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
