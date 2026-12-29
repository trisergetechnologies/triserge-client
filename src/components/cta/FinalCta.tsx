import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

const ease = [0.22, 1, 0.36, 1] as const;

const buttonBase =
  "group inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full border px-7 py-3.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300 motion-reduce:transition-none sm:w-auto sm:text-base";

const arrowClass =
  "inline-block transition-[translate] duration-300 motion-safe:group-hover:translate-x-1";

export default function FinalCta() {
  const reduceMotion = useReducedMotion();

  const item = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
  };

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative w-full overflow-hidden bg-[#0a0e14] px-5 py-24 text-center text-white sm:px-6 md:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_0%,rgba(20,184,166,0.12),transparent_70%),radial-gradient(ellipse_45%_40%_at_50%_100%,rgba(6,182,212,0.06),transparent_70%)]"
      />

      <motion.div
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
        className="relative mx-auto flex max-w-4xl flex-col items-center"
      >
        <motion.p
          variants={item}
          className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-400"
        >
          LET'S BUILD SOMETHING GREAT
        </motion.p>

        <motion.h2
          id="final-cta-heading"
          variants={item}
          className="mt-6 text-balance text-4xl font-semibold leading-[1.06] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Have a Project in Mind?{" "}
          <span className="font-['Source_Serif_4',Georgia,serif] font-medium italic">
            Let's Build It Together.
          </span>
        </motion.h2>

        <motion.div
          variants={item}
          className="mt-7 max-w-2xl space-y-4 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8 md:mt-8"
        >
          <p>
            Whether you're starting with an idea, improving an existing system or planning a new digital product, Triserge Technologies is ready to help you move forward.
          </p>
          <p>
            Let's discuss your requirements and explore the right technology approach for your business.
          </p>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4 md:mt-12"
        >
          <Link
            to="/contact"
            className={`${buttonBase} border-white bg-white text-[#0a0e14] hover:border-teal-200 hover:bg-teal-200`}
          >
            Discuss Your Project <span className={arrowClass}>→</span>
          </Link>
          <Link
            to="/services"
            className={`${buttonBase} border-slate-400/60 bg-transparent text-white hover:border-white hover:bg-white/10`}
          >
            Explore Our Services <span className={arrowClass}>→</span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
