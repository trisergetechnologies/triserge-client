import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Box,
  Cloud,
  Code2,
  CreditCard,
  KeyRound,
  LayoutDashboard,
  Plug,
  RefreshCw,
  Smartphone,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageSeo from "../../components/seo/PageSeo";
import FaqAccordion from "../../components/servicepage/FaqAccordion";
import {
  Breadcrumbs,
  Eyebrow,
  ProjectActions,
  Reveal,
  Section,
  SectionHeader,
  ServicePageShell,
  type Crumb,
} from "../../components/servicepage/ServicePageParts";
import { MvpScopePreview, StartupHeroVisual, TenancyPreview } from "../../components/servicepage/StartupVisuals";
import { buildServiceSchema } from "../../components/servicepage/structuredData";
import { body, CONTACT_HREF, container, focusRing, h2, h3, serif, small } from "../../components/servicepage/styles";
import TechnologyList from "../../components/servicepage/TechnologyList";
import { serviceRoutes, SITE_URL } from "../services/serviceRoutes";
import { industryRoutes } from "./industryRoutes";
import {
  approach,
  challenges,
  closing,
  ctaLabel,
  faqs,
  features,
  hero,
  journey,
  partnership,
  related,
  saas,
  seo,
  solutions,
  technology,
  understanding,
} from "./startupsContent";

const industry = industryRoutes.startups;

const breadcrumbs: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: industry.title, href: industry.path },
];

const baseSchema = buildServiceSchema({
  name: "Startup Software Development",
  description: seo.description,
  path: industry.path,
  offerings: solutions.items,
  audiences: ["Startup founders", "Entrepreneurs", "Early-stage startups", "Growing technology businesses", "SaaS companies"],
  breadcrumbs,
  faqs: faqs.items,
});

const structuredData = {
  ...baseSchema,
  "@graph": baseSchema["@graph"].filter((node) => node["@type"] !== "FAQPage"),
};

const solutionIcons = [Box, Cloud, AppWindow, Smartphone, Code2, Sparkles, Wrench, Plug];
const saasIcons = [Blocks, KeyRound, Users, LayoutDashboard, CreditCard, RefreshCw];

const itemTitle = "text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]";
const button = `group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border px-4 py-3 text-center text-sm font-semibold transition-colors duration-300 motion-reduce:transition-none sm:w-auto sm:px-6 sm:text-base ${focusRing}`;
const arrow = "h-4 w-4 shrink-0 transition-[translate] duration-300 motion-safe:group-hover:translate-x-1";

function Heading({ text }: { text: string }) {
  return text.split(/((?:E|AI|Multi|Third|Early|Role|Super)-[A-Za-z]+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export default function StartupsSaas() {
  return (
    <ServicePageShell>
      <PageSeo
        title={seo.title}
        description={seo.description}
        canonical={`${SITE_URL}${industry.path}`}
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
                className="text-pretty text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-[#111111] sm:text-5xl xl:text-6xl"
              >
                Software Development{" "}
                <span className="lg:block">
                  for <span className={serif}>Startups & SaaS Businesses</span>
                </span>
              </h1>
              <div className={`mt-8 max-w-2xl space-y-4 ${body}`}>
                {hero.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <ProjectActions className="mt-10" primaryLabel={ctaLabel} />
            </div>
            <div className="mx-auto w-full max-w-2xl lg:col-span-6 lg:max-w-none">
              <StartupHeroVisual />
            </div>
          </div>
        </div>
      </section>

      <Section id="understanding" muted>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <h2 id="understanding" className={`${h2} lg:col-span-5`}>
            {understanding.heading}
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
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#E5E5E5] sm:grid-cols-2 lg:grid-cols-3">
            {understanding.areas.map((area) => (
              <div key={area.title} className="bg-white p-6">
                <dt className="font-semibold leading-snug text-[#111111]">{area.title}</dt>
                <dd className={`mt-1 ${small}`}>{area.description}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      <Section id="solutions">
        <SectionHeader id="solutions" heading={solutions.heading} intro={solutions.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
            {solutions.items.map((item, i) => {
              const Icon = solutionIcons[i];
              return (
                <li key={item.title} className="border-t border-[#111111] pt-6">
                  <Icon aria-hidden="true" className="mb-5 h-6 w-6 text-teal-700" />
                  <h3 className={itemTitle}>
                    <Heading text={item.title} />
                  </h3>
                  <p className={`mt-2 ${small}`}>{item.description}</p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Section>

      <Section id="journey" muted>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <h2 id="journey" className={h2}>
              <Heading text={journey.heading} />
            </h2>
            <p className={`mt-6 max-w-2xl ${body}`}>{journey.intro}</p>
          </Reveal>
          <Reveal className="max-w-xl lg:col-span-6 lg:max-w-none" delay={0.1}>
            <MvpScopePreview />
          </Reveal>
        </div>
        <Reveal className="mt-12 md:mt-16">
          <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {journey.items.map((item, i) => (
              <li key={item.title} className="rounded-2xl border border-[#E5E5E5] bg-white p-6">
                <div aria-hidden="true" className="mb-5 flex gap-1.5">
                  {journey.items.map((_, step) => (
                    <span key={step} className={`h-1.5 flex-1 rounded-full ${step <= i ? "bg-teal-600" : "bg-[#e3e8e8]"}`} />
                  ))}
                </div>
                <p aria-hidden="true" className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
                  Stage {i + 1}
                </p>
                <h3 className={`mt-2 ${h3}`}>{item.title}</h3>
                <p className={`mt-2 ${small}`}>{item.description}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      <Section id="saas">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 id="saas" className={h2}>
                {saas.heading}
              </h2>
              <p className={`mt-6 ${body}`}>{saas.intro}</p>
            </Reveal>
            <Reveal className="mt-10 max-w-xl lg:sticky lg:top-44 lg:max-w-none" delay={0.1}>
              <TenancyPreview />
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7">
            <ul className="grid gap-4 sm:grid-cols-2">
              {saas.items.map((item, i) => {
                const Icon = saasIcons[i];
                return (
                  <li key={item.title} className="rounded-2xl bg-[#f4f7f7] p-6">
                    <Icon aria-hidden="true" className="mb-4 h-5 w-5 text-teal-700" />
                    <h3 className={itemTitle}>
                      <Heading text={item.title} />
                    </h3>
                    <p className={`mt-2 ${small}`}>{item.description}</p>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section id="features" muted>
        <SectionHeader id="features" heading={features.heading} intro={features.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="gap-x-10 sm:columns-2 lg:columns-3">
            {features.items.map((item) => (
              <li key={item.title} className="flex break-inside-avoid gap-3 border-t border-[#d9dede] py-5">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-teal-600" />
                <div className="min-w-0">
                  <h3 className="font-semibold leading-snug text-[#111111]">
                    <Heading text={item.title} />
                  </h3>
                  <p className={`mt-1 ${small}`}>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="challenges">
        <SectionHeader id="challenges" heading={challenges.heading} intro={challenges.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {challenges.items.map((item) => (
              <li key={item.title} className="rounded-2xl border border-[#E5E5E5] p-6 md:row-span-2 md:grid md:grid-rows-subgrid md:gap-y-5">
                <div>
                  <p aria-hidden="true" className="text-xs font-semibold uppercase tracking-[0.16em] text-[#666666]">
                    Challenge
                  </p>
                  <h3 className={`mt-2 ${h3}`}>{item.title}</h3>
                </div>
                <div className="mt-5 border-t border-[#E5E5E5] pt-4 md:mt-0">
                  <p aria-hidden="true" className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
                    Our approach
                  </p>
                  <p className={`mt-2 ${small}`}>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="approach" muted>
        <SectionHeader id="approach" heading={approach.heading} intro={approach.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ol className="grid gap-x-12 sm:grid-cols-2">
            {approach.items.map((item, i) => (
              <li key={item.title} className="flex gap-5 border-t border-[#cfd6d6] py-6">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#111111] text-sm font-semibold tabular-nums text-white"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className={h3}>{item.title}</h3>
                  <p className={`mt-1.5 ${small}`}>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      <Section id="technology">
        <SectionHeader id="technology" heading={technology.heading} intro={technology.intro} />
        <Reveal className="mt-12 md:mt-16">
          <TechnologyList categories={technology.categories} />
        </Reveal>
      </Section>

      <Section id="partnership" muted>
        <Reveal className="grid gap-10 rounded-3xl border border-[#E5E5E5] bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12">
          <div className="lg:col-span-5">
            <h2 id="partnership" className={h2}>
              {partnership.heading}
            </h2>
            <p className={`mt-6 ${body}`}>{partnership.paragraph}</p>
          </div>
          <ul className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5] lg:col-span-7">
            {partnership.items.map((item) => (
              <li key={item.title} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6">
                <h3 className="font-semibold leading-7 text-[#111111]">{item.title}</h3>
                <p className={small}>{item.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="related">
        <SectionHeader id="related" heading={related.heading} />
        <Reveal className="mt-10 md:mt-14">
          <ul className="border-t border-[#d9dede]">
            {related.services.map(({ key, description }) => {
              const target = serviceRoutes[key];
              return (
                <li
                  key={key}
                  className="group relative grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-2 border-b border-[#d9dede] py-6 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <h3 className={`${h3} md:col-span-5`}>
                    <Link
                      to={target.path}
                      className={`rounded transition-colors after:absolute after:inset-0 group-hover:text-teal-700 ${focusRing}`}
                    >
                      <Heading text={target.title} />
                    </Link>
                  </h3>
                  <p className={`${small} col-span-2 md:col-span-6`}>{description}</p>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="col-start-2 row-start-1 mt-0.5 h-5 w-5 justify-self-end text-[#888888] transition-colors group-hover:text-teal-700 md:col-span-1 md:col-start-auto md:row-start-auto md:mt-0"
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

      <section aria-labelledby="service-cta" className="border-t border-[#E5E5E5] py-20 md:py-28">
        <div className={container}>
          <Reveal className="rounded-3xl border border-teal-600/15 bg-[radial-gradient(ellipse_60%_90%_at_100%_0%,rgba(20,184,166,0.12),transparent_70%),linear-gradient(#f4f7f7,#f4f7f7)] px-5 py-12 sm:px-10 md:py-16 lg:px-14">
            <div className="max-w-3xl">
              <Eyebrow>{closing.eyebrow}</Eyebrow>
              <h2 id="service-cta" className={h2}>
                {closing.question} <span className="block">{closing.invitation}</span>
              </h2>
              <div className={`mt-6 max-w-2xl space-y-3 ${body}`}>
                {closing.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link
                  to={CONTACT_HREF}
                  className={`${button} border-[#111111] bg-[#111111] text-white hover:border-teal-700 hover:bg-teal-700`}
                >
                  {ctaLabel}
                  <ArrowRight aria-hidden="true" className={arrow} />
                </Link>
                <Link
                  to="/services/"
                  className={`${button} border-[#111111]/30 bg-white text-[#111111] hover:border-teal-700 hover:text-teal-700`}
                >
                  Explore Our Services
                  <ArrowRight aria-hidden="true" className={arrow} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </ServicePageShell>
  );
}
