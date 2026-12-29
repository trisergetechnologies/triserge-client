import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Cog,
  FileSearch,
  GraduationCap,
  Headset,
  LayoutDashboard,
  Megaphone,
  MessagesSquare,
  Plug,
  Search,
  ShoppingBag,
  Sparkles,
  ThumbsUp,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageSeo from "../../components/seo/PageSeo";
import { AiHeroVisual, AssistantPreview, WorkflowPreview } from "../../components/servicepage/AiVisuals";
import FaqAccordion from "../../components/servicepage/FaqAccordion";
import {
  Breadcrumbs,
  Eyebrow,
  Reveal,
  Section,
  SectionHeader,
  ServicePageShell,
  type Crumb,
} from "../../components/servicepage/ServicePageParts";
import { buildServiceSchema } from "../../components/servicepage/structuredData";
import { body, CONTACT_HREF, container, focusRing, h2, h3, serif, small } from "../../components/servicepage/styles";
import TechnologyList from "../../components/servicepage/TechnologyList";
import {
  applications,
  approach,
  audiences,
  closing,
  cta,
  faqs,
  hero,
  partnership,
  related,
  seo,
  solutions,
  technology,
  understanding,
} from "./aiSolutionsContent";
import { serviceRoutes, SITE_URL } from "./serviceRoutes";

const service = serviceRoutes.aiSolutions;

const breadcrumbs: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: service.title, href: service.path },
];

const baseSchema = buildServiceSchema({
  name: service.title,
  description: seo.description,
  path: service.path,
  offerings: solutions.items,
  audiences: audiences.items.map((item) => item.title),
  breadcrumbs,
  faqs: faqs.items,
});

const structuredData = {
  ...baseSchema,
  "@graph": baseSchema["@graph"]
    .filter((node) => node["@type"] !== "FAQPage")
    .map((node) =>
      "hasOfferCatalog" in node
        ? { ...node, hasOfferCatalog: { ...node.hasOfferCatalog, name: `${service.title} Services` } }
        : node,
    ),
};

const solutionIcons = [MessagesSquare, Sparkles, Workflow, FileSearch, Search, ThumbsUp, LayoutDashboard, Plug];
const applicationIcons = [Headset, Cog, Megaphone, ShoppingBag, GraduationCap, BookOpen];

const button = `group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors duration-300 motion-reduce:transition-none sm:w-auto sm:text-base ${focusRing}`;
const arrow = "h-4 w-4 shrink-0 transition-[translate] duration-300 motion-safe:group-hover:translate-x-1";

function Actions({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 ${className}`}>
      <Link
        to={CONTACT_HREF}
        className={`${button} border-[#111111] bg-[#111111] text-white hover:border-teal-700 hover:bg-teal-700`}
      >
        {cta.primary}
        <ArrowRight aria-hidden="true" className={arrow} />
      </Link>
      <Link
        to={cta.secondaryHref}
        className={`${button} border-[#111111]/30 bg-white text-[#111111] hover:border-teal-700 hover:text-teal-700`}
      >
        {cta.secondary}
        <ArrowRight aria-hidden="true" className={arrow} />
      </Link>
    </div>
  );
}

function Heading({ text }: { text: string }) {
  return text.split(/((?:AI|E|Business)-[A-Za-z]+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export default function AiPoweredSolutions() {
  return (
    <ServicePageShell>
      <PageSeo
        title={seo.title}
        description={seo.description}
        canonical={`${SITE_URL}${service.path}`}
        image={`${SITE_URL}${seo.image}`}
        imageAlt={seo.imageAlt}
        siteName="Triserge Technologies"
        structuredData={structuredData}
      />

      <section aria-labelledby="service-hero" className="pb-20 pt-8 md:pb-28 md:pt-10">
        <div className={container}>
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-10 grid items-center gap-12 md:mt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <Eyebrow>{hero.eyebrow}</Eyebrow>
              <h1
                id="service-hero"
                className="text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-[#111111] sm:text-balance sm:text-5xl xl:text-6xl"
              >
                <Heading text="AI-Powered Solutions and " />
                <span className={serif}>AI Integration Services for Businesses</span>
              </h1>
              <div className={`mt-8 max-w-2xl space-y-4 ${body}`}>
                {hero.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <Actions className="mt-10" />
            </div>
            <div className="mx-auto w-full max-w-2xl lg:col-span-6 lg:max-w-none">
              <AiHeroVisual />
            </div>
          </div>
        </div>
      </section>

      <Section id="understanding" muted>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <h2 id="understanding" className={`${h2} lg:col-span-5`}>
            <Heading text={understanding.heading} />
          </h2>
          <div className="lg:col-span-7">
            <p className="text-xl font-medium leading-relaxed tracking-[-0.015em] text-[#111111] sm:text-2xl">
              {understanding.definition}
            </p>
            <div className={`mt-6 space-y-4 ${body}`}>
              {understanding.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#E5E5E5] lg:grid-cols-3">
            {understanding.approaches.map((item, i) => (
              <li key={item.title} className="bg-white p-6 sm:p-8">
                <span aria-hidden="true" className="mb-5 flex gap-1.5">
                  {[0, 1, 2].map((n) => (
                    <span key={n} className={`h-1.5 w-6 rounded-full ${n === i ? "bg-teal-600" : "bg-[#e3e8e8]"}`} />
                  ))}
                </span>
                <h3 className={h3}>
                  <Heading text={item.title} />
                </h3>
                <p className={`mt-2 ${small}`}>{item.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="solutions">
        <SectionHeader id="solutions" heading={solutions.heading} intro={solutions.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {solutions.items.map((item, i) => {
              const Icon = solutionIcons[i];
              return (
                <li key={item.title} className="border-t border-[#E5E5E5] pt-6">
                  <Icon aria-hidden="true" className="mb-4 h-5 w-5 text-teal-700" />
                  <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]">
                    <Heading text={item.title} />
                  </h3>
                  <p className={`mt-2 ${small}`}>{item.description}</p>
                </li>
              );
            })}
          </ul>
          <p className={`mt-12 max-w-3xl border-l-2 border-teal-500 pl-4 ${small}`}>{solutions.note}</p>
        </Reveal>
      </Section>

      <Section id="applications" muted>
        <SectionHeader id="applications" heading={applications.heading} intro={applications.intro} />
        <div className="mt-12 grid items-start gap-10 md:mt-16 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {applications.items.map((item, i) => {
                const Icon = applicationIcons[i];
                return (
                  <li key={item.title} className="border-b border-[#d9dede] py-6">
                    <h3 className={`flex items-start gap-3 ${h3}`}>
                      <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal-700 sm:mt-1" />
                      <span>
                        <Heading text={item.title} />
                      </span>
                    </h3>
                    <p className={`mt-2 ${small}`}>{item.description}</p>
                  </li>
                );
              })}
            </ul>
          </Reveal>
          <Reveal className="mx-auto w-full max-w-xl lg:col-span-5 lg:max-w-none" delay={0.1}>
            <AssistantPreview />
          </Reveal>
        </div>
        <Reveal className="mt-12 md:mt-16">
          <WorkflowPreview />
        </Reveal>
      </Section>

      <Section id="approach">
        <SectionHeader id="approach" heading={approach.heading} intro={approach.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {approach.items.map((item, i) => (
              <li key={item.title} className="rounded-2xl bg-[#f4f7f7] p-6 sm:p-7">
                <span aria-hidden="true" className="text-sm font-semibold tabular-nums text-teal-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={`mt-3 ${h3}`}>{item.title}</h3>
                <p className={`mt-2 ${small}`}>{item.description}</p>
              </li>
            ))}
          </ol>
          <p className={`mt-10 max-w-3xl border-l-2 border-teal-500 pl-4 ${small}`}>{approach.note}</p>
        </Reveal>
      </Section>

      <Section id="technology" muted>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-14">
          <h2 id="technology" className={`${h2} lg:col-span-7`}>
            <Heading text={technology.heading} />
          </h2>
          <p className={`${body} lg:col-span-5`}>{technology.intro}</p>
        </Reveal>
        <Reveal className="mt-12 md:mt-16">
          <TechnologyList categories={technology.categories} />
        </Reveal>
      </Section>

      <Section id="audiences">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <h2 id="audiences" className={h2}>
              {audiences.heading}
            </h2>
            <p className={`mt-6 ${body}`}>{audiences.intro}</p>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {audiences.items.map((item) => (
                <li key={item.title} className="border-l-2 border-teal-500 pl-5">
                  <h3 className={h3}>{item.title}</h3>
                  <p className={`mt-2 ${small}`}>{item.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section id="partnership" muted>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <h2 id="partnership" className={`${h2} lg:col-span-6`}>
            <Heading text={partnership.heading} />
          </h2>
          <div className={`space-y-4 lg:col-span-6 ${body}`}>
            {partnership.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-12 md:mt-16">
          <ul className="divide-y divide-[#E5E5E5] rounded-2xl border border-[#E5E5E5] bg-white px-6 sm:px-8">
            {partnership.items.map((item) => (
              <li key={item.title} className="grid gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                <h3 className={`${h3} md:col-span-5`}>{item.title}</h3>
                <p className={`${small} md:col-span-7`}>{item.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="related">
        <SectionHeader id="related" heading={related.heading} />
        <Reveal className="mt-10 md:mt-14">
          <ul className="border-t border-[#E5E5E5]">
            {related.services.map(({ key, description }) => {
              const target = serviceRoutes[key];
              return (
                <li
                  key={key}
                  className="group relative grid gap-2 border-b border-[#E5E5E5] py-6 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <h3 className={`${h3} md:col-span-5`}>
                    <Link
                      to={target.path}
                      className={`rounded transition-colors after:absolute after:inset-0 group-hover:text-teal-700 ${focusRing}`}
                    >
                      <Heading text={target.title} />
                    </Link>
                  </h3>
                  <p className={`${small} md:col-span-6`}>{description}</p>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="hidden h-5 w-5 justify-self-end text-[#888888] transition-colors group-hover:text-teal-700 md:col-span-1 md:block"
                  />
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Section>

      <Section id="faq" muted>
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <h2 id="faq" className={h2}>
              {faqs.heading}
            </h2>
          </Reveal>
          <Reveal className="mt-10 md:mt-14">
            <FaqAccordion items={faqs.items} />
          </Reveal>
        </div>
      </Section>

      <section aria-labelledby="service-cta" className="border-t border-[#E5E5E5] bg-white py-20 md:py-28">
        <div className={container}>
          <Reveal className="rounded-3xl border border-teal-600/15 bg-[radial-gradient(ellipse_60%_90%_at_100%_100%,rgba(6,182,212,0.12),transparent_70%),linear-gradient(#f4f7f7,#f4f7f7)] px-6 py-12 sm:px-10 md:py-16 lg:px-14">
            <div className="max-w-3xl">
              <Eyebrow>{closing.eyebrow}</Eyebrow>
              <h2 id="service-cta" className={h2}>
                {closing.heading}
              </h2>
              <div className={`mt-6 max-w-2xl space-y-3 ${body}`}>
                {closing.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <Actions className="mt-10" />
            </div>
          </Reveal>
        </div>
      </section>
    </ServicePageShell>
  );
}
