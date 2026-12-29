import { motion, useReducedMotion } from "framer-motion";
import { Code2, Layers, Target, TrendingUp } from "lucide-react";

const features = [
  {
    title: "End-to-End Development",
    desc: "We manage the complete development journey, from initial planning and thoughtful design to development, testing and deployment of your digital solutions.",
    icon: Layers,
    index: "01",
    span: "lg:col-span-7",
    iconWrap:
      "bg-teal-400/15 text-teal-300 shadow-[0_0_24px_rgba(45,212,191,0.18)]",
    hoverBorder: "hover:border-teal-400/45",
    glow: "bg-teal-400/20",
    accent: "text-teal-300",
  },
  {
    title: "Business-Focused Solutions",
    desc: "We understand your business requirements and build tailored technology solutions that align with your workflows, simplify operations and support your business objectives.",
    icon: Target,
    index: "02",
    span: "lg:col-span-5",
    iconWrap:
      "bg-cyan-400/15 text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.16)]",
    hoverBorder: "hover:border-cyan-400/45",
    glow: "bg-cyan-400/20",
    accent: "text-cyan-300",
  },
  {
    title: "Modern Engineering",
    desc: "We combine modern technologies, clean code and proven engineering practices to develop reliable, secure and maintainable applications for real-world business needs.",
    icon: Code2,
    index: "03",
    span: "lg:col-span-5",
    iconWrap:
      "bg-sky-400/15 text-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.16)]",
    hoverBorder: "hover:border-sky-400/45",
    glow: "bg-sky-400/20",
    accent: "text-sky-300",
  },
  {
    title: "Scalable Digital Products",
    desc: "We build flexible digital products with scalable architecture, helping your business adapt to changing requirements, support growth and evolve with emerging opportunities.",
    icon: TrendingUp,
    index: "04",
    span: "lg:col-span-7",
    iconWrap:
      "bg-violet-400/15 text-violet-300 shadow-[0_0_24px_rgba(167,139,250,0.16)]",
    hoverBorder: "hover:border-violet-400/40",
    glow: "bg-violet-400/20",
    accent: "text-violet-300",
  },
];

export default function Culture() {
  const reduceMotion = useReducedMotion();

  const fadeUp = reduceMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 20 };

  const visible = { opacity: 1, y: 0 };

  return (
    <section
      aria-labelledby="trust-heading"
      className="relative w-full overflow-hidden bg-[#050505] px-4 py-20 text-white sm:px-6 md:py-28 lg:px-8 xl:px-12 2xl:px-16"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(45,212,191,0.14),transparent_34%),radial-gradient(circle_at_88%_78%,rgba(99,102,241,0.12),transparent_32%)]" />
        <div className="absolute inset-0 opacity-[0.035] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={fadeUp}
          whileInView={visible}
          transition={{ duration: reduceMotion ? 0 : 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-4xl"
        >
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-teal-400" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-400">
              WHY TRISERGE
            </p>
          </div>

          <h2
            id="trust-heading"
            className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl lg:text-6xl"
          >
            A Technology Partner Focused on{" "}
            <span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-sky-300 bg-clip-text text-transparent">
              Your Business Goals
            </span>
          </h2>

          <p className="mt-6 max-w-2xl font-['Source_Serif_4',Georgia,serif] text-base leading-7 text-gray-300 sm:mt-8 sm:text-lg sm:leading-8">
            We combine technical expertise, thoughtful design and a business-first approach to build technology solutions around your requirements. From initial planning to deployment, we focus on creating practical, reliable and scalable digital experiences.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-2 md:gap-6 lg:grid-cols-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.article
                key={feature.title}
                initial={fadeUp}
                whileInView={visible}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : 0.12 + index * 0.11,
                  ease: "easeOut",
                }}
                viewport={{ once: true, amount: 0.2 }}
                className={`group relative flex h-full min-h-[220px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/[0.055] hover:shadow-[0_24px_70px_rgba(0,0,0,0.38)] sm:p-8 ${feature.span} ${feature.hoverBorder}`}
              >
                <div
                  className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl transition duration-300 group-hover:opacity-100 ${feature.glow} opacity-70`}
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

                <div className="relative flex items-start justify-between gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl transition duration-300 group-hover:scale-110 ${feature.iconWrap}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span
                    className={`text-xs font-semibold tracking-[0.22em] ${feature.accent}`}
                  >
                    {feature.index}
                  </span>
                </div>

                <h3 className="relative mt-8 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  {feature.title}
                </h3>

                <p className="relative mt-3 max-w-xl text-sm leading-6 text-gray-300 sm:text-base sm:leading-7">
                  {feature.desc}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
