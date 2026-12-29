import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bell,
  CalendarClock,
  CalendarDays,
  Check,
  CreditCard,
  HeartPulse,
  House,
  Layers,
  LayoutDashboard,
  MapPin,
  Package,
  Plug,
  Repeat,
  Rocket,
  Scissors,
  Smartphone,
  Store,
  UserRound,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageSeo from "../../components/seo/PageSeo";
import FaqAccordion from "../../components/servicepage/FaqAccordion";
import { AssignmentPreview, OnDemandHeroVisual } from "../../components/servicepage/OnDemandVisuals";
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
import TechnologyList from "../../components/servicepage/TechnologyList";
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
  technology,
  understanding,
} from "./onDemandContent";

const industry = industryRoutes.onDemand;

const breadcrumbs: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: industry.title, href: industry.path },
];

const baseSchema = buildServiceSchema({
  name: "On-Demand Service App Development",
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

const solutionIcons = [House, Package, Store, CalendarDays, Wrench, MapPin, Repeat, Layers];
const audienceIcons = [House, Package, Scissors, Wrench, HeartPulse, Rocket];
const featureIcons = [Smartphone, UserRound, LayoutDashboard];
const integrationIcons = [MapPin, Activity, Bell, CreditCard, CalendarClock, Plug];

const itemTitle = "text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]";
const button = `group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border px-6 py-3 text-center text-sm font-semibold transition-colors duration-300 motion-reduce:transition-none sm:w-auto sm:text-base ${focusRing}`;
const arrow = "h-4 w-4 shrink-0 transition-[translate] duration-300 motion-safe:group-hover:translate-x-1";

function Heading({ text }: { text: string }) {
  return text.split(/((?:On|ON|AI|Multi|Third|Real|Subscription)-[A-Za-z]+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

function Header({ id, heading, intro }: { id: string; heading: string; intro: string }) {
  return (
    <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-14">
      <h2 id={id} className={`${h2} lg:col-span-7`}>
        <Heading text={heading} />
      </h2>
      <p className={`${body} lg:col-span-5`}>{intro}</p>
    </Reveal>
  );
}

export default function OnDemandServices() {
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
              <Eyebrow>
                <Heading text={hero.eyebrow} />
              </Eyebrow>
              <h1
                id="service-hero"
                className="text-pretty text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-[#111111] sm:text-5xl xl:text-[3.5rem]"
              >
                <Heading text="On-Demand Service App & Platform Development " />
                <span className={`block ${serif}`}>for Growing Businesses</span>
              </h1>
              <div className={`mt-8 max-w-2xl space-y-4 ${body}`}>
                {hero.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <ProjectActions className="mt-10" primaryLabel={ctaLabel} />
            </div>
            <div className="mx-auto w-full max-w-2xl lg:col-span-6 lg:max-w-none">
              <OnDemandHeroVisual />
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
          <h3 className={h3}>{understanding.journeyTitle}</h3>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {understanding.journey.map((step, i) => (
              <li key={step.text} className="flex gap-4 rounded-2xl border border-[#E5E5E5] bg-white p-5">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#111111] text-sm font-semibold text-white"
                >
                  {i + 1}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">{step.role}</p>
                  <p className="mt-1 font-medium leading-6 text-[#111111]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      <Section id="solutions">
        <Header id="solutions" heading={solutions.heading} intro={solutions.intro} />
        <Reveal className="mt-12 md:mt-16">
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
                    <h3 className={h3}>
                      <Heading text={item.title} />
                    </h3>
                    <p className={`mt-2 ${small}`}>{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Section>

      <Section id="audiences" muted>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <h2 id="audiences" className={h2}>
              {audiences.heading}
            </h2>
            <p className={`mt-6 max-w-2xl ${body}`}>{audiences.intro}</p>
          </Reveal>
          <Reveal className="max-w-xl lg:col-span-5 lg:max-w-none" delay={0.1}>
            <AssignmentPreview />
          </Reveal>
        </div>
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.items.map((item, i) => {
              const Icon = audienceIcons[i];
              return (
                <li key={item.title} className="rounded-2xl border border-[#E5E5E5] bg-white p-6">
                  <Icon aria-hidden="true" className="mb-5 h-6 w-6 text-teal-700" />
                  <h3 className={itemTitle}>{item.title}</h3>
                  <p className={`mt-2 ${small}`}>{item.description}</p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Section>

      <Section id="features">
        <Header id="features" heading={features.heading} intro={features.intro} />
        <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-3 lg:gap-y-0">
          {features.groups.map((group, i) => {
            const Icon = featureIcons[i];
            return (
              <Reveal key={group.title} className="overflow-hidden rounded-2xl border border-[#E5E5E5] lg:row-span-2 lg:grid lg:grid-rows-subgrid"
                delay={i * 0.08}
              >
                <div className="bg-[#111111] px-6 py-5">
                  <h3 className="flex items-start gap-3 text-lg font-semibold leading-snug tracking-[-0.02em] text-white">
                    <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#c9d1d1]">{group.intro}</p>
                </div>
                <ul className="grid content-start gap-x-8 gap-y-3 p-6 sm:grid-cols-2 lg:grid-cols-1">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.95rem] leading-6 text-[#333333]">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-teal-700" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section id="integrations" muted>
        <Header id="integrations" heading={integrations.heading} intro={integrations.intro} />
        <Reveal className="mt-12 md:mt-16">
          <div className="rounded-2xl border border-teal-600/25 bg-white p-5 sm:p-8">
            <div className="mx-auto max-w-3xl">
              <ul className="grid grid-cols-3 gap-2 sm:gap-6">
                {["Customers", "Providers", "Operations"].map((node) => (
                  <li key={node} className="flex flex-col items-center">
                    <span className="w-full rounded-full bg-teal-50 px-1 py-2.5 text-center text-[0.7rem] font-semibold text-teal-900 min-[400px]:text-xs sm:text-sm">
                      {node}
                    </span>
                    <span aria-hidden="true" className="h-5 w-px bg-teal-500" />
                  </li>
                ))}
              </ul>
              <p className="rounded-2xl bg-[#111111] px-4 py-3 text-center text-sm font-semibold text-white">
                Shared platform backend
              </p>
            </div>
            <ul className="mt-8 grid gap-x-10 gap-y-8 border-t border-[#E5E5E5] pt-8 sm:grid-cols-2 lg:grid-cols-3">
              {integrations.items.map((item, i) => {
                const Icon = integrationIcons[i];
                return (
                  <li key={item.title}>
                    <h3 className={`flex items-start gap-3 ${itemTitle}`}>
                      <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                      <span>
                        <Heading text={item.title} />
                      </span>
                    </h3>
                    <p className={`mt-2 ${small}`}>{item.description}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </Section>

      <Section id="challenges">
        <SectionHeader id="challenges" heading={challenges.heading} intro={challenges.intro} />
        <Reveal className="mt-12 md:mt-16">
          <div
            aria-hidden="true"
            className="hidden grid-cols-12 gap-8 pb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#666666] md:grid"
          >
            <span className="col-span-5">Challenge</span>
            <span className="col-span-7 text-teal-700">How we approach it</span>
          </div>
          <ul className="border-t border-[#111111]">
            {challenges.items.map((item) => (
              <li key={item.title} className="grid gap-3 border-b border-[#E5E5E5] py-6 md:grid-cols-12 md:gap-8">
                <h3 className={`${h3} md:col-span-5`}>{item.title}</h3>
                <p className={`flex gap-3 md:col-span-7 ${small}`}>
                  <ArrowRight aria-hidden="true" className="mt-1.5 h-4 w-4 shrink-0 text-teal-700" />
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="approach" muted>
        <SectionHeader id="approach" heading={approach.heading} intro={approach.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {approach.items.map((item, i) => (
              <li key={item.title} className="relative border-t border-[#cfd6d6] pt-6">
                <span aria-hidden="true" className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-teal-600" />
                <p aria-hidden="true" className="text-sm font-semibold tabular-nums text-teal-700">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className={`mt-2 ${h3}`}>{item.title}</h3>
                <p className={`mt-2 ${small}`}>{item.description}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      <Section id="technology">
        <Header id="technology" heading={technology.heading} intro={technology.intro} />
        <Reveal className="mt-12 md:mt-16">
          <TechnologyList categories={technology.categories} />
        </Reveal>
      </Section>

      <Section id="partnership" muted>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-44">
              <h2 id="partnership" className={h2}>
                <Heading text={partnership.heading} />
              </h2>
              <p className={`mt-6 ${body}`}>{partnership.paragraph}</p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7">
            <ul className="grid gap-4 sm:grid-cols-2">
              {partnership.items.map((item) => (
                <li key={item.title} className="rounded-2xl border border-[#E5E5E5] bg-white p-6">
                  <h3 className={itemTitle}>
                    <Heading text={item.title} />
                  </h3>
                  <p className={`mt-2 ${small}`}>{item.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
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
              <Heading text={faqs.heading} />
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
              <Eyebrow>
                <Heading text={closing.eyebrow} />
              </Eyebrow>
              <h2 id="service-cta" className={h2}>
                <Heading text={closing.question} />{" "}
                <span className="block">{closing.invitation}</span>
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
