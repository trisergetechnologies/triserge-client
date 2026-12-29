import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

type Model = {
  title: string;
  description: string;
  bestFor: string;
  surface: string;
};

const models: Model[] = [
  {
    title: "Project-Based Development",
    description:
      "Build a complete digital solution with a clearly defined scope, milestones, deliverables and project timeline.",
    bestFor: "Websites, applications, e-commerce platforms and custom software.",
    surface: "bg-[#1c1f24]",
  },
  {
    title: "MVP Development",
    description:
      "Transform an initial idea into a functional minimum viable product, focusing on essential features and early market validation.",
    bestFor: "Startups, founders and new digital product ideas.",
    surface: "bg-[#22262c]",
  },
  {
    title: "Dedicated Development Resources",
    description:
      "Extend your development capacity with dedicated technical resources aligned with your project requirements and workflow.",
    bestFor: "Businesses with ongoing development requirements.",
    surface: "bg-[#1a1d22]",
  },
  {
    title: "Ongoing Support & Maintenance",
    description:
      "Keep your digital products updated, maintained and performing through continuous technical support and improvements.",
    bestFor: "Existing applications, websites and business platforms.",
    surface: "bg-[#24282e]",
  },
];

const STACK_QUERY = "(min-width: 900px) and (min-height: 700px)";
const STACK_OFFSET = 18;
const ease = [0.22, 1, 0.36, 1] as const;
const pad = (index: number) => String(index + 1).padStart(2, "0");

function Intro() {
  return (
    <div>
      <div className="mb-5 flex items-center gap-4 lg:mb-6">
        <span className="h-px w-10 bg-teal-600" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">HOW WE WORK</p>
      </div>

      <h2
        id="engagement-heading"
        className="text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-[#111111] sm:text-5xl min-[900px]:text-[2.6rem] lg:text-[clamp(2.6rem,6.5vh,3rem)] xl:text-[clamp(3rem,6.5vh,3.75rem)]"
      >
        Flexible Engagement Models for{" "}
        <span className="font-['Source_Serif_4',Georgia,serif] font-medium italic">
          Every Business Need
        </span>
      </h2>

      <p className="mt-6 max-w-xl text-base leading-7 text-[#555555] lg:mt-7 lg:text-lg lg:leading-8">
        Whether you need a complete digital product, an MVP to validate your idea or ongoing engineering support, we offer flexible engagement models aligned with your project requirements and business goals.
      </p>

      <Link
        to="/contact"
        className="group mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#111111] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 motion-reduce:transition-none"
      >
        Discuss Your Project
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-[translate] duration-300 motion-safe:group-hover:translate-x-1"
        />
      </Link>
    </div>
  );
}

function ModelContent({ model, index }: { model: Model; index: number }) {
  return (
    <>
      <div className="flex items-center gap-4">
        <span className="font-['Source_Serif_4',Georgia,serif] text-3xl leading-none text-teal-300 lg:text-4xl">
          {pad(index)}
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
        <span aria-hidden="true" className="text-xs font-medium tabular-nums tracking-[0.14em] text-slate-400">
          {pad(index)} / {pad(models.length - 1)}
        </span>
      </div>

      <h3 className="mt-8 text-2xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-3xl lg:mt-10 lg:text-4xl lg:[@media(max-height:760px)]:mt-6">
        {model.title}
      </h3>
      <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 lg:text-lg lg:leading-8">
        {model.description}
      </p>

      <div className="mt-auto pt-8">
        <p className="border-t border-white/10 pt-5 text-sm leading-6 text-slate-300 lg:text-base lg:leading-7">
          <span className="font-semibold text-teal-300">Best for:</span> {model.bestFor}
        </p>
      </div>
    </>
  );
}

const panelClass =
  "flex flex-col rounded-2xl border border-white/10 p-6 sm:p-8 lg:p-10 xl:p-12 lg:[@media(max-height:760px)]:p-8";

function StackedPanel({
  model,
  index,
  progress,
}: {
  model: Model;
  index: number;
  progress: MotionValue<number>;
}) {
  const steps = models.length - 1;
  const rest = index * STACK_OFFSET;
  // Each step has a short hold at both ends so every panel settles before the next arrives.
  const phase = (value: number, step: number) =>
    Math.min(Math.max((value * steps - step - 0.1) / 0.75, 0), 1);

  const y = useTransform(progress, (value) => {
    if (index === 0) return "0px";
    const t = phase(value, index - 1);
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    return `calc(${(1 - eased) * 80}% + ${rest}px)`;
  });
  const opacity = useTransform(progress, (value) =>
    index === 0 ? 1 : Math.min(phase(value, index - 1) / 0.3, 1),
  );
  const scale = useTransform(progress, (value) => {
    let covered = 0;
    for (let step = index; step < steps; step++) covered += phase(value, step);
    return 1 - covered * 0.025;
  });

  return (
    <motion.li
      style={{ y, opacity, scale, zIndex: index + 1 }}
      className={`${panelClass} ${model.surface} col-start-1 row-start-1 origin-top shadow-[0_-12px_30px_-18px_rgba(0,0,0,0.45)] will-change-transform`}
    >
      <ModelContent model={model} index={index} />
    </motion.li>
  );
}

function StackedLayout() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  return (
    <div ref={trackRef} className="relative" style={{ height: `${models.length * 75 + 25}vh` }}>
      <div className="sticky top-0 grid h-screen grid-cols-12 items-center gap-8 pb-8 pt-40 lg:gap-12 xl:gap-16">
        <div className="col-span-5">
          <Intro />
        </div>

        <div className="col-span-7 flex h-full min-h-0 items-center overflow-hidden [mask-image:linear-gradient(to_bottom,black_calc(100%-28px),transparent)]">
          <ol
            className="grid w-full"
            style={{ paddingBottom: (models.length - 1) * STACK_OFFSET }}
          >
            {models.map((model, index) => (
              <StackedPanel key={model.title} model={model} index={index} progress={progress} />
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

function StaticLayout({ reduceMotion }: { reduceMotion: boolean }) {
  const hidden = reduceMotion ? false : { opacity: 0, y: 20 };
  const visible = { opacity: 1, y: 0 };

  return (
    <div className="grid gap-12 py-20 md:py-28 min-[900px]:grid-cols-12 min-[900px]:items-start lg:gap-12 xl:gap-16">
      <motion.div
        initial={hidden}
        whileInView={visible}
        transition={{ duration: reduceMotion ? 0 : 0.6, ease }}
        viewport={{ once: true, amount: 0.3 }}
        className="min-[900px]:col-span-5"
      >
        <Intro />
      </motion.div>

      <ol className="grid gap-4 sm:gap-5 min-[900px]:col-span-7">
        {models.map((model, index) => (
          <motion.li
            key={model.title}
            initial={hidden}
            whileInView={visible}
            transition={{ duration: reduceMotion ? 0 : 0.55, ease }}
            viewport={{ once: true, amount: 0.2 }}
            className={`${panelClass} ${model.surface}`}
          >
            <ModelContent model={model} index={index} />
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export default function EngagementModels() {
  const reduceMotion = useReducedMotion() ?? false;
  const [canStack, setCanStack] = useState(() => window.matchMedia(STACK_QUERY).matches);

  useEffect(() => {
    const query = window.matchMedia(STACK_QUERY);
    const sync = () => setCanStack(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return (
    <section
      aria-labelledby="engagement-heading"
      className="relative w-full overflow-x-clip bg-white px-4 text-[#111111] sm:px-6 lg:px-8 xl:px-12 2xl:px-16"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        {canStack && !reduceMotion ? (
          <div className="pb-16">
            <StackedLayout />
          </div>
        ) : (
          <StaticLayout reduceMotion={reduceMotion} />
        )}
      </div>
    </section>
  );
}
