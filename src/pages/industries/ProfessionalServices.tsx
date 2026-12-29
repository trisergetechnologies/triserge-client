import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Calculator,
  Check,
  Contact,
  Database,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Mail,
  Megaphone,
  Plug,
  Receipt,
  Scale,
  Sparkles,
  UserRound,
  Users,
  UserSearch,
  Workflow,
  MonitorSmartphone,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageSeo from "../../components/seo/PageSeo";
import FaqAccordion from "../../components/servicepage/FaqAccordion";
import { DocumentPreview, ProfessionalHeroVisual } from "../../components/servicepage/ProfessionalVisuals";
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
import { body, CONTACT_HREF, container, focusRing, h2, h3, serif, small, WORK_HREF } from "../../components/servicepage/styles";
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
} from "./professionalContent";

const industry = industryRoutes.professional;

const breadcrumbs: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: industry.title, href: industry.path },
];

const baseSchema = buildServiceSchema({
  name: "Professional Services Software Development",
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

const solutionIcons = [Contact, FolderKanban, LayoutDashboard, MonitorSmartphone, FileText, Workflow, Users, Database];
const audienceIcons = [Briefcase, Megaphone, Scale, Calculator, UserSearch, UserRound];
const featureIcons = [Contact, FolderKanban, Users, FileText, BarChart3];
const integrationIcons = [Contact, Mail, FileText, Receipt, Plug, Sparkles];

const itemTitle = "text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]";
const button = `group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border px-3 py-3 text-center text-sm font-semibold transition-colors duration-300 motion-reduce:transition-none sm:w-auto sm:px-6 sm:text-base ${focusRing}`;
const arrow = "h-4 w-4 shrink-0 transition-[translate] duration-300 motion-safe:group-hover:translate-x-1";

function Heading({ text }: { text: string }) {
  return text.split(/((?:E|AI|Third|Business)-[A-Za-z]+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

function Actions({ secondary, href }: { secondary: string; href: string }) {
  return (
    <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
      <Link
        to={CONTACT_HREF}
        className={`${button} border-[#111111] bg-[#111111] text-white hover:border-teal-700 hover:bg-teal-700`}
      >
        {ctaLabel}
        <ArrowRight aria-hidden="true" className={arrow} />
      </Link>
      <Link to={href} className={`${button} border-[#111111]/30 bg-white text-[#111111] hover:border-teal-700 hover:text-teal-700`}>
        {secondary}
        <ArrowRight aria-hidden="true" className={arrow} />
      </Link>
    </div>
  );
}

export default function ProfessionalServices() {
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
                <span className="sm:block">
                  for <span className={serif}>Professional Services Businesses</span>
                </span>
              </h1>
              <div className={`mt-8 max-w-2xl space-y-4 ${body}`}>
                {hero.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <Actions secondary="Explore Our Work" href={WORK_HREF} />
            </div>
            <div className="mx-auto w-full max-w-2xl lg:col-span-6 lg:max-w-none">
              <ProfessionalHeroVisual />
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
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#E5E5E5] sm:grid-cols-2 xl:grid-cols-4">
            {solutions.items.map((item, i) => {
              const Icon = solutionIcons[i];
              return (
                <li key={item.title} className="bg-white p-6 sm:p-7">
                  <Icon aria-hidden="true" className="mb-5 h-6 w-6 text-teal-700" />
                  <h3 className={itemTitle}>{item.title}</h3>
                  <p className={`mt-2 ${small}`}>{item.description}</p>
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
            <DocumentPreview />
          </Reveal>
        </div>
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-x-14 border-t border-[#111111] md:grid-cols-2">
            {audiences.items.map((item, i) => {
              const Icon = audienceIcons[i];
              return (
                <li key={item.title} className="flex gap-5 border-b border-[#d9dede] py-7">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 ring-1 ring-[#E5E5E5]"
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

      <Section id="features">
        <SectionHeader id="features" heading={features.heading} intro={features.intro} />
        <Reveal className="mt-12 md:mt-16">
          <div className="border-t border-[#111111]">
            {features.groups.map((group, i) => {
              const Icon = featureIcons[i];
              return (
                <div key={group.title} className="grid gap-4 border-b border-[#E5E5E5] py-7 lg:grid-cols-12 lg:gap-8">
                  <h3 className={`flex items-start gap-3 lg:col-span-4 ${h3}`}>
                    <Icon aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-teal-700" />
                    {group.title}
                  </h3>
                  <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:col-span-8">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-3 text-[0.95rem] leading-6 text-[#333333]">
                        <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-teal-700" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Section>

      <Section id="integrations" muted>
        <SectionHeader id="integrations" heading={integrations.heading} intro={integrations.intro} />
        <Reveal className="mt-12 md:mt-16">
          <div className="mx-auto w-fit rounded-full bg-[#111111] px-6 py-3 text-center text-sm font-semibold text-white">
            Your business application
          </div>
          <div aria-hidden="true" className="mx-auto h-8 w-px bg-teal-500" />
          <ul className="grid gap-4 rounded-3xl border border-teal-600/25 bg-white p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
            {integrations.items.map((item, i) => {
              const Icon = integrationIcons[i];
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
      </Section>

      <Section id="challenges">
        <SectionHeader id="challenges" heading={challenges.heading} intro={challenges.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-5 md:grid-cols-2">
            {challenges.items.map((item) => (
              <li
                key={item.title}
                className="overflow-hidden rounded-2xl border border-[#E5E5E5] md:row-span-2 md:grid md:grid-rows-subgrid md:gap-y-0"
              >
                <h3 className={`${h3} px-6 py-5`}>{item.title}</h3>
                <p className={`flex gap-3 border-t border-[#E5E5E5] bg-[#f4f7f7] px-6 py-5 ${small}`}>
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
            <ol className="relative ml-3.5 space-y-8 border-l border-teal-600/40 pl-8">
              {approach.items.map((item, i) => (
                <li key={item.title} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[calc(2rem+14.5px)] top-0 flex h-7 w-7 items-center justify-center rounded-full bg-[#111111] text-xs font-semibold text-white"
                  >
                    {i + 1}
                  </span>
                  <h3 className={h3}>{item.title}</h3>
                  <p className={`mt-1.5 ${small}`}>{item.description}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      <Section id="technology">
        <SectionHeader id="technology" heading={technology.heading} intro={technology.intro} />
        <Reveal className="mt-12 md:mt-16">
          <TechnologyList categories={technology.categories} />
        </Reveal>
      </Section>

      <Section id="partnership" muted>
        <SectionHeader id="partnership" heading={partnership.heading} intro={partnership.paragraph} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="flex flex-wrap gap-4">
            {partnership.items.map((item) => (
              <li
                key={item.title}
                className="grow basis-full rounded-2xl border border-[#E5E5E5] bg-white p-6 sm:basis-[calc(50%-0.5rem)] xl:basis-[calc(25%-0.75rem)]"
              >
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
                {closing.heading}
              </h2>
              <div className={`mt-6 max-w-2xl space-y-3 ${body}`}>
                {closing.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <Actions secondary="Explore Our Services" href="/services/" />
            </div>
          </Reveal>
        </div>
      </section>
    </ServicePageShell>
  );
}
