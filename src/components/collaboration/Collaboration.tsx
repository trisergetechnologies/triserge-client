import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Handshake,
  Megaphone,
  Puzzle,
  Rocket,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  {
    title: "Freelancers & Independent Professionals",
    description:
      "Have a project but need additional developers, technical expertise or execution support? Collaborate with us to handle larger assignments, meet deadlines and take on opportunities beyond your individual capacity.",
    icon: UserRound,
  },
  {
    title: "Startups & Founders",
    description:
      "Have an idea but lack a technical team to build it? Work with us to turn your concept into an MVP, application or scalable digital product with a collaborative development approach.",
    icon: Rocket,
  },
  {
    title: "Software Development Companies",
    description:
      "Need additional development capacity, specialized technical support or help managing overlapping projects? Partner with us to strengthen execution capabilities and manage project workloads.",
    icon: Building2,
  },
  {
    title: "Digital Marketing Agencies",
    description:
      "Your clients may need websites, web applications, mobile apps or custom software alongside marketing services. Collaborate with us to extend your service capabilities without building an in-house development team.",
    icon: Megaphone,
  },
  {
    title: "Lead Generators & Business Development Professionals",
    description:
      "Have access to potential clients or businesses looking for technology solutions? Build a referral or business collaboration with us and connect genuine project opportunities with the right technical team.",
    icon: Handshake,
  },
  {
    title: "Other Business & Creative Professionals",
    description:
      "Have complementary skills, a professional network or an opportunity that requires technical execution? Let's explore how our capabilities can work together to deliver more value.",
    icon: Puzzle,
  },
];

const challenges = [
  {
    title: "Deadlines Are Approaching",
    description: "You have a project to deliver but need additional hands to complete it on time.",
  },
  {
    title: "The Project Is Complex",
    description: "You have the opportunity, but the technical requirements exceed your current capabilities.",
  },
  {
    title: "Your Team Is Overloaded",
    description: "You are handling too many clients or projects and need additional development capacity.",
  },
  {
    title: "You Don't Have an In-House Team",
    description: "You need technical execution without hiring and managing a permanent development team.",
  },
  {
    title: "You Lack the Right Infrastructure",
    description: "You have the skills or client relationships but need a development setup and execution partner.",
  },
  {
    title: "You Don't Want to Turn Down Opportunities",
    description: "You want to accept more projects without compromising your ability to deliver.",
  },
];

const steps = [
  {
    title: "Share the Opportunity",
    description: "Tell us about your project, requirements or collaboration idea.",
  },
  {
    title: "Understand the Requirements",
    description: "We discuss the scope, responsibilities, resources and timeline.",
  },
  {
    title: "Define the Collaboration",
    description: "We mutually agree on execution, communication and commercial terms.",
  },
  {
    title: "Work Together",
    description: "Our teams coordinate to execute the project and deliver the agreed outcomes.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;
const pad = (index: number) => String(index + 1).padStart(2, "0");
const subheading =
  "text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#111111] sm:text-4xl lg:text-[2.75rem]";
const button =
  "group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 motion-reduce:transition-none sm:w-auto sm:text-base";
const arrow =
  "h-4 w-4 shrink-0 transition-[translate] duration-300 motion-safe:group-hover:translate-x-1";

function Reveal({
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
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : delay, ease }}
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Collaboration() {
  const reduceMotion = useReducedMotion();
  const reveal = (index: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : index * 0.08, ease },
    viewport: { once: true, amount: 0.2 },
  });

  return (
    <section
      aria-labelledby="collaboration-heading"
      className="relative isolate my-20 py-20 text-[#111111] before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-[calc(100vw+4px)] before:-translate-x-1/2 before:bg-white md:my-24 md:py-28 lg:py-32"
    >
      <div>
        <Reveal>
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-teal-600" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
              COLLABORATE WITH US
            </p>
          </div>

          <h2
            id="collaboration-heading"
            className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-[#111111] sm:text-5xl lg:text-6xl"
          >
            Let's Collaborate.{" "}
            <span className="block font-['Source_Serif_4',Georgia,serif] font-medium italic">
              Let's Build More Together.
            </span>
          </h2>

          <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 text-base leading-7 text-[#555555] sm:text-lg sm:leading-8 lg:col-span-7">
              <p>
                Every project comes with its own challenges. Deadlines get closer, workloads increase, technical requirements become complex and finding the right development team isn't always easy.
              </p>
              <p>
                At Triserge Technologies, we believe these challenges shouldn't stop good opportunities from becoming successful projects.
              </p>
              <p>
                We collaborate with freelancers, startups, software development companies, digital marketing agencies and independent professionals to provide technical expertise, development support and a dependable execution partner.
              </p>
            </div>

            <p className="self-center border-l-2 border-teal-500 pl-6 font-['Source_Serif_4',Georgia,serif] text-2xl font-medium leading-snug tracking-[-0.02em] text-[#111111] sm:text-3xl lg:col-span-5 lg:pl-8">
              You bring the opportunity. We bring the technical capabilities.{" "}
              <span className="italic text-teal-700">Together, we make it happen.</span>
            </p>
          </div>
        </Reveal>

        <ul aria-label="Software development collaboration opportunities" className="mt-14 grid grid-cols-1 gap-5 md:mt-20 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {categories.map(({ title, description, icon: Icon }, index) => (
            <motion.li key={title} {...reveal(index % 3)} className="md:row-span-3 md:grid md:grid-rows-subgrid md:gap-0">
              <article className="group flex h-full flex-col md:row-span-3 md:grid md:grid-rows-subgrid md:gap-0 rounded-2xl border border-[#E5E5E5] bg-[#fafafa] p-6 transition-[border-color,box-shadow,translate] duration-300 hover:border-teal-500/50 hover:shadow-[0_16px_36px_-20px_rgba(15,23,42,0.25)] motion-safe:hover:-translate-y-1 motion-reduce:transition-none sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/15 transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white motion-reduce:transition-none">
                    <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span aria-hidden="true" className="text-xs font-medium tabular-nums tracking-[0.14em] text-[#888888]">
                    {pad(index)}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold leading-snug tracking-[-0.025em] text-[#111111]">
                  {title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-7 text-[#555555]">{description}</p>
              </article>
            </motion.li>
          ))}
        </ul>

        <div className="mt-20 grid gap-10 border-t border-[#E5E5E5] pt-16 md:mt-28 md:pt-20 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <h3 id="collaboration-challenges" className={subheading}>Have You Ever Faced These Challenges?</h3>
          </Reveal>

          <ol aria-labelledby="collaboration-challenges" className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {challenges.map((challenge, index) => (
              <motion.li
                key={challenge.title}
                {...reveal(index % 2)}
                className={`flex gap-4 border-b border-[#E5E5E5] py-6 ${index === 0 ? "pt-0" : ""} ${index === 1 ? "sm:pt-0" : ""}`}
              >
                <span aria-hidden="true" className="pt-1 text-xs font-semibold tabular-nums tracking-[0.12em] text-teal-700">
                  {pad(index)}
                </span>
                <div>
                  <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]">
                    {challenge.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-7 text-[#555555]">{challenge.description}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-20 md:mt-28">
          <Reveal>
            <h3 id="collaboration-process" className={`${subheading} max-w-2xl`}>A Shared Approach to Getting Things Done</h3>
          </Reveal>

          <ol aria-labelledby="collaboration-process" className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, index) => (
              <motion.li
                key={step.title}
                {...reveal(index)}
                className="relative flex gap-5 lg:block"
              >
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-8 left-6 top-12 w-px bg-gradient-to-b from-teal-500/60 to-[#E5E5E5] lg:-right-6 lg:bottom-auto lg:left-12 lg:top-6 lg:h-px lg:w-auto lg:bg-gradient-to-r"
                  />
                )}
                <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-teal-600/40 bg-white text-sm font-semibold tabular-nums text-teal-700">
                  {pad(index)}
                </span>
                <div className="pt-2 lg:pr-4 lg:pt-6">
                  <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-7 text-[#555555]">{step.description}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-20 md:mt-28">
          <div className="rounded-3xl border border-teal-600/15 bg-[radial-gradient(ellipse_70%_80%_at_50%_0%,rgba(20,184,166,0.12),transparent_70%),linear-gradient(#f4f7f7,#f4f7f7)] px-6 py-12 text-center sm:px-10 md:py-16">
            <h3 className={`${subheading} mx-auto max-w-2xl`}>You Don't Have to Do It All Alone.</h3>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#555555] sm:text-lg sm:leading-8">
              Whether you need a development partner for an urgent project, additional technical capacity for your growing business or someone dependable to execute opportunities, let's explore how we can work together.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link to="/contact" className={`${button} border-[#111111] bg-[#111111] text-white hover:border-teal-700 hover:bg-teal-700`}>
                Become a Collaboration Partner
                <ArrowRight aria-hidden="true" className={arrow} />
              </Link>
              <Link to="/contact" className={`${button} border-[#111111]/30 bg-white text-[#111111] hover:border-teal-700 hover:text-teal-700`}>
                Discuss a Project
                <ArrowRight aria-hidden="true" className={arrow} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
