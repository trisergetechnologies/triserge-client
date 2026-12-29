import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  CreditCard,
  Factory,
  Globe,
  Layers,
  LayoutGrid,
  MapPinned,
  Network,
  Package,
  Plug,
  Rocket,
  Store,
  Tag,
  Truck,
  Users,
  Warehouse,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageSeo from "../../components/seo/PageSeo";
import FaqAccordion from "../../components/servicepage/FaqAccordion";
import { B2BOrderPreview, CataloguePreview, RetailHeroVisual } from "../../components/servicepage/RetailVisuals";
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
import { buildServiceSchema } from "../../components/servicepage/structuredData";
import { body, CONTACT_HREF, container, focusRing, h2, h3, serif, small } from "../../components/servicepage/styles";
import { serviceRoutes, SITE_URL } from "../services/serviceRoutes";
import { industryRoutes } from "./industryRoutes";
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
  understanding,
} from "./retailContent";

const industry = industryRoutes.retail;

const breadcrumbs: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: industry.title, href: industry.path },
];

const baseSchema = buildServiceSchema({
  name: "E-commerce & Retail Software Development",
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

const solutionIcons = [Globe, Warehouse, Tag, Network, Store, Boxes, LayoutGrid, Layers];
const audienceIcons = [Tag, Globe, Store, Truck, Factory, MapPinned, Rocket];
const integrationIcons = [CreditCard, Truck, Package, Users, BarChart3, Plug];

const itemTitle = "text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]";
const button = `group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border px-3 py-3 text-center text-sm font-semibold sm:px-6 transition-colors duration-300 motion-reduce:transition-none sm:w-auto sm:text-base ${focusRing}`;
const arrow = "h-4 w-4 shrink-0 transition-[translate] duration-300 motion-safe:group-hover:translate-x-1";

function Heading({ text }: { text: string }) {
  return text.split(/((?:E|AI|Multi|Third)-[A-Za-z]+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export default function EcommerceRetail() {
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
                <Heading text="E-commerce & Retail Software Solutions " />
                <span className={`lg:block ${serif}`}>for Modern Businesses</span>
              </h1>
              <div className={`mt-8 max-w-2xl space-y-4 ${body}`}>
                {hero.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <ProjectActions className="mt-10" primaryLabel={ctaLabel} />
            </div>
            <div className="mx-auto w-full max-w-2xl lg:col-span-6 lg:max-w-none">
              <RetailHeroVisual />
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
          <dl className="grid gap-x-10 gap-y-6 rounded-2xl border border-[#E5E5E5] bg-white p-6 sm:grid-cols-2 sm:p-8 xl:grid-cols-4">
            <div className="rounded-xl bg-[#111111] p-4">
              <dt className="font-semibold leading-snug text-white">Where retail technology helps</dt>
              <dd className="mt-1 text-[0.95rem] leading-7 text-[#c9d1d1]">The main areas a commerce business manages digitally.</dd>
            </div>
            {understanding.areas.map((area) => (
              <div key={area.title} className="border-l-2 border-teal-500 pl-4">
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
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {solutions.items.map((item, i) => {
              const Icon = solutionIcons[i];
              return (
                <li key={item.title} className="rounded-2xl border border-[#E5E5E5] p-6">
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

      <Section id="audiences" muted>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 id="audiences" className={h2}>
                {audiences.heading}
              </h2>
              <p className={`mt-6 ${body}`}>{audiences.intro}</p>
            </Reveal>
            <Reveal className="mt-10 max-w-xl lg:sticky lg:top-44 lg:max-w-none" delay={0.1}>
              <B2BOrderPreview />
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7">
            <ul className="divide-y divide-[#d9dede] border-y border-[#d9dede]">
              {audiences.items.map((item, i) => {
                const Icon = audienceIcons[i];
                return (
                  <li key={item.title} className="grid gap-2 py-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8">
                    <h3 className={`flex items-start gap-3 ${itemTitle}`}>
                      <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                      <span>
                        <Heading text={item.title} />
                      </span>
                    </h3>
                    <p className={`pl-8 sm:pl-0 ${small}`}>{item.description}</p>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section id="features">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <h2 id="features" className={h2}>
              {features.heading}
            </h2>
            <p className={`mt-6 max-w-2xl ${body}`}>{features.intro}</p>
          </Reveal>
          <Reveal className="max-w-xl lg:col-span-5 lg:max-w-none" delay={0.1}>
            <CataloguePreview />
          </Reveal>
        </div>
        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-3">
          {features.groups.map((group) => (
            <Reveal key={group.title}>
              <p className="border-b border-[#111111] pb-4 text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
                {group.title}
              </p>
              <ul className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-1">
                {group.items.map((item) => (
                  <li key={item.title}>
                    <h3 className={itemTitle}>
                      <Heading text={item.title} />
                    </h3>
                    <p className={`mt-1 ${small}`}>{item.description}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="integrations" muted>
        <SectionHeader id="integrations" heading={integrations.heading} intro={integrations.intro} />
        <Reveal className="mt-12 md:mt-16">
          <div className="mx-auto w-fit rounded-full bg-[#111111] px-6 py-3 text-center text-sm font-semibold text-white">
            Your commerce platform
          </div>
          <div aria-hidden="true" className="mx-auto h-8 w-px bg-teal-500" />
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-teal-600/25 bg-[#E5E5E5] sm:grid-cols-2 lg:grid-cols-3">
            {integrations.items.map((item, i) => {
              const Icon = integrationIcons[i];
              return (
                <li key={item.title} className="bg-white p-6 sm:p-8">
                  <span
                    aria-hidden="true"
                    className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700"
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
        </Reveal>
      </Section>

      <Section id="challenges">
        <SectionHeader id="challenges" heading={challenges.heading} intro={challenges.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-5 md:grid-cols-2">
            {challenges.items.map((item) => (
              <li key={item.title} className="flex flex-col overflow-hidden rounded-2xl border border-[#E5E5E5]">
                <h3 className={`${h3} px-6 py-5`}>{item.title}</h3>
                <p className={`flex flex-1 gap-3 border-t border-[#E5E5E5] bg-[#f4f7f7] px-6 py-5 ${small}`}>
                  <ArrowRight aria-hidden="true" className="mt-1.5 h-4 w-4 shrink-0 text-teal-700" />
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="approach" muted>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-44">
              <h2 id="approach" className={h2}>
                {approach.heading}
              </h2>
              <p className={`mt-6 ${body}`}>{approach.intro}</p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7">
            <ol className="space-y-4">
              {approach.items.map((item, i) => (
                <li key={item.title} className="flex gap-5 rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
                  <span aria-hidden="true" className="pt-0.5 text-lg font-semibold tabular-nums text-teal-700">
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
        </div>
      </Section>

      <Section id="partnership">
        <SectionHeader id="partnership" heading={partnership.heading} intro={partnership.paragraph} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {partnership.items.map((item) => (
              <li key={item.title} className="border-t border-[#111111] pt-5">
                <h3 className={h3}>{item.title}</h3>
                <p className={`mt-2 ${small}`}>{item.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="related" muted>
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

      <Section id="faq">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <h2 id="faq" className={h2}>
              <Heading text={faqs.heading} />
            </h2>
          </Reveal>
          <Reveal className="mt-10 md:mt-14">
            <FaqAccordion items={faqs.items} />
          </Reveal>
        </div>
      </Section>

      <section aria-labelledby="service-cta" className="pb-20 md:pb-28">
        <div className={container}>
          <Reveal className="rounded-3xl border border-teal-600/15 bg-[radial-gradient(ellipse_60%_90%_at_100%_0%,rgba(20,184,166,0.12),transparent_70%),linear-gradient(#f4f7f7,#f4f7f7)] px-5 py-12 sm:px-10 md:py-16 lg:px-14">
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
