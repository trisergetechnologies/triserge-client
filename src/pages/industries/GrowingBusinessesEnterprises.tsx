import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  Building2,
  Check,
  Cloud,
  Contact,
  Database,
  LayoutDashboard,
  MapPinned,
  Network,
  Plug,
  RefreshCw,
  Store,
  Users,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageSeo from "../../components/seo/PageSeo";
import { EnterpriseHeroVisual } from "../../components/servicepage/EnterpriseVisuals";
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
import { serviceRoutes, SITE_URL } from "../services/serviceRoutes";
import {
  approach,
  audiences,
  challenges,
  closing,
  ctaLabel,
  faqs,
  features,
  hero,
  integrations,
  partnership,
  related,
  seo,
  solutions,
  technology,
  understanding,
} from "./enterpriseContent";
import { industryRoutes } from "./industryRoutes";

const industry = industryRoutes.enterprise;

const breadcrumbs: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: industry.title, href: industry.path },
];

const baseSchema = buildServiceSchema({
  name: "Business Software Development",
  description: seo.description,
  path: industry.path,
  offerings: solutions.items,
  audiences: audiences.items.map((item) => item.title),
  breadcrumbs,
  faqs: faqs.items,
});

const structuredData = {
  ...baseSchema,
  "@graph": baseSchema["@graph"].filter((node) => node["@type"] !== "FAQPage"),
};

const solutionIcons = [LayoutDashboard, Boxes, Contact, Workflow, BarChart3, Users, Network, RefreshCw];
const audienceIcons = [Store, Building2, MapPinned, Network];
const integrationIcons = [Network, RefreshCw, Database, Cloud, Plug];

const itemTitle = "text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]";
const button = `group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border px-3 py-3 text-center text-sm font-semibold transition-colors duration-300 motion-reduce:transition-none sm:w-auto sm:px-6 sm:text-base ${focusRing}`;
const arrow = "h-4 w-4 shrink-0 transition-[translate] duration-300 motion-safe:group-hover:translate-x-1";
const index = (i: number) => String(i + 1).padStart(2, "0");

function Heading({ text }: { text: string }) {
  return text.split(/((?:E|AI|Multi|Third|Mid|Medium|Cloud|Business)-[A-Za-z]+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

function Actions({ secondary }: { secondary: string }) {
  return (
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
        {secondary}
        <ArrowRight aria-hidden="true" className={arrow} />
      </Link>
    </div>
  );
}

export default function GrowingBusinessesEnterprises() {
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
                className="text-pretty text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-[#111111] sm:text-5xl xl:text-[3.5rem]"
              >
                Business Software Solutions{" "}
                <span className="sm:max-lg:block">
                  for <span className={serif}>Growing Businesses & Enterprises</span>
                </span>
              </h1>
              <div className={`mt-8 max-w-2xl space-y-4 ${body}`}>
                {hero.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <Actions secondary="Explore Our Services" />
            </div>
            <div className="mx-auto w-full max-w-2xl lg:col-span-6 lg:max-w-none">
              <EnterpriseHeroVisual />
            </div>
          </div>
        </div>
      </section>

      <Section id="understanding" muted>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-44">
              <h2 id="understanding" className={h2}>
                {understanding.heading}
              </h2>
              <p className="mt-8 text-xl font-medium leading-relaxed tracking-[-0.015em] text-[#111111]">{understanding.lead}</p>
              <p className={`mt-5 ${body}`}>{understanding.paragraph}</p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7">
            <ol className="divide-y divide-[#E5E5E5] rounded-2xl border border-[#E5E5E5] bg-white">
              {understanding.items.map((item, i) => (
                <li key={item.title} className="flex gap-5 p-6 sm:p-7">
                  <span aria-hidden="true" className="pt-0.5 text-lg font-semibold tabular-nums text-teal-700">
                    {index(i)}
                  </span>
                  <div>
                    <h3 className={h3}>{item.title}</h3>
                    <p className={`mt-1.5 ${small}`}>{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      <Section id="solutions">
        <SectionHeader id="solutions" heading={solutions.heading} intro={solutions.intro} />
        <Reveal className="mt-10">
          <p className={`max-w-4xl border-l-2 border-teal-500 pl-5 ${body}`}>{solutions.definition}</p>
        </Reveal>
        <Reveal className="mt-12 md:mt-14">
          <ul className="grid gap-x-14 border-t border-[#111111] md:grid-cols-2">
            {solutions.items.map((item, i) => {
              const Icon = solutionIcons[i];
              return (
                <li key={item.title} className="flex gap-5 border-b border-[#E5E5E5] py-7">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className={h3}>{item.title}</h3>
                    <p className={`mt-2 ${small}`}>{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Section>

      <Section id="audiences" muted>
        <SectionHeader id="audiences" heading={audiences.heading} intro={audiences.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {audiences.items.map((item, i) => {
              const Icon = audienceIcons[i];
              return (
                <li key={item.title} className="rounded-2xl border border-[#E5E5E5] bg-white p-6">
                  <span
                    aria-hidden="true"
                    className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#111111] text-teal-300"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className={h3}>
                    <Heading text={item.title} />
                  </h3>
                  <p className={`mt-2 ${small}`}>{item.description}</p>
                </li>
              );
            })}
          </ul>
          <p className={`mt-6 ${small}`}>{audiences.note}</p>
        </Reveal>
      </Section>

      <Section id="features">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <h2 id="features" className={h2}>
              {features.heading}
            </h2>
            <p className={`mt-6 ${body}`}>{features.intro}</p>
            <p className={`mt-4 ${small}`}>{features.note}</p>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {features.items.map((item) => (
                <li key={item} className="flex gap-3 border-t border-[#E5E5E5] py-4 text-[0.95rem] leading-6 text-[#222222]">
                  <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-teal-700" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section id="integrations" muted>
        <SectionHeader id="integrations" heading={integrations.heading} intro={integrations.intro} />
        <Reveal className="mt-12 md:mt-16">
          <p className="font-semibold text-[#111111]">{integrations.lead}</p>
          <ul className="mt-6 flex flex-wrap gap-4">
            {integrations.items.map((item, i) => {
              const Icon = integrationIcons[i];
              return (
                <li
                  key={item.title}
                  className="grow basis-full rounded-2xl border border-[#E5E5E5] bg-white p-6 sm:basis-[calc(50%-0.5rem)] sm:p-8 lg:basis-[calc(33.333%-0.7rem)]"
                >
                  <Icon aria-hidden="true" className="mb-4 h-5 w-5 text-teal-700" />
                  <h3 className={h3}>
                    <Heading text={item.title} />
                  </h3>
                  <p className={`mt-2 ${small}`}>{item.description}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 rounded-2xl bg-[#111111] px-6 py-5 text-[0.95rem] leading-7 text-[#d5dddd] sm:px-8">
            {integrations.note}
          </p>
        </Reveal>
      </Section>

      <Section id="challenges">
        <SectionHeader id="challenges" heading={challenges.heading} />
        <Reveal className="mt-12 md:mt-16">
          <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {challenges.items.map((item, i) => (
              <li key={item.title} className="border-t border-[#111111] pt-6">
                <p aria-hidden="true" className={`text-3xl leading-none text-teal-700 ${serif}`}>
                  {index(i)}
                </p>
                <h3 className={`mt-4 ${h3}`}>{item.title}</h3>
                <p className={`mt-2 ${small}`}>{item.description}</p>
              </li>
            ))}
          </ol>
          <p className="mt-14 rounded-2xl bg-[#f4f7f7] px-6 py-6 text-lg font-medium leading-relaxed text-[#111111] sm:px-8 sm:text-xl">
            {challenges.closing}
          </p>
        </Reveal>
      </Section>

      <Section id="approach" muted>
        <SectionHeader id="approach" heading={approach.heading} intro={approach.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {approach.items.map((item, i) => (
              <li key={item.title} className="rounded-2xl border border-[#E5E5E5] bg-white p-6">
                <p aria-hidden="true" className="text-sm font-semibold tabular-nums text-teal-700">
                  {index(i)}
                </p>
                <h3 className={`mt-3 ${h3}`}>{item.title}</h3>
                <p className={`mt-2 ${small}`}>{item.description}</p>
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
        <Reveal className="grid gap-10 rounded-3xl border border-[#E5E5E5] bg-white p-6 sm:p-10 xl:grid-cols-12 xl:gap-14 xl:p-12">
          <div className="max-w-3xl xl:col-span-5">
            <h2 id="partnership" className={h2}>
              {partnership.heading}
            </h2>
            <p className={`mt-6 ${body}`}>{partnership.intro}</p>
          </div>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 xl:col-span-7">
            {partnership.items.map((item) => (
              <li key={item.title} className="border-t-2 border-teal-600 pt-5">
                <h3 className={itemTitle}>
                  <Heading text={item.title} />
                </h3>
                <p className={`mt-2 ${small}`}>{item.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="related">
        <SectionHeader id="related" heading={related.heading} intro={related.intro} />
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
          <Link
            to="/services/"
            className={`group mt-8 inline-flex items-center gap-2 rounded font-semibold text-[#111111] transition-colors hover:text-teal-700 ${focusRing}`}
          >
            View all services
            <ArrowRight aria-hidden="true" className={arrow} />
          </Link>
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
          <Reveal className="rounded-3xl border border-teal-600/15 bg-[#f4f7f7] px-5 py-12 sm:px-10 md:py-16 lg:px-14">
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
              <Actions secondary="Explore All Services" />
            </div>
          </Reveal>
        </div>
      </section>
    </ServicePageShell>
  );
}
