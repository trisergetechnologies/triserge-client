import {
  ArrowUpRight,
  BarChart3,
  Briefcase,
  CalendarCheck,
  Cloud,
  GraduationCap,
  LayoutDashboard,
  Store,
  UserCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageSeo from "../../components/seo/PageSeo";
import FaqAccordion from "../../components/servicepage/FaqAccordion";
import RelatedServices from "../../components/servicepage/RelatedServices";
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
import { body, container, focusRing, h2, h3, serif, small } from "../../components/servicepage/styles";
import TechnologyList from "../../components/servicepage/TechnologyList";
import {
  AppArchitectureDiagram,
  WebAppHeroVisual,
  WebAppPreview,
  WebsitePreview,
} from "../../components/servicepage/WebAppVisuals";
import { serviceRoutes, SITE_URL } from "./serviceRoutes";
import {
  audiences,
  closing,
  faqs,
  features,
  hero,
  partnership,
  developmentProcess,
  related,
  seo,
  solutions,
  technology,
  understanding,
} from "./webApplicationContent";

const service = serviceRoutes.webApplication;

const breadcrumbs: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: service.title, href: service.path },
];

const structuredData = buildServiceSchema({
  name: service.title,
  description: seo.description,
  path: service.path,
  offerings: solutions.items,
  audiences: audiences.items.map((item) => item.title),
  breadcrumbs,
  faqs: faqs.items,
});

const solutionIcons = [Briefcase, UserCircle, LayoutDashboard, Cloud, CalendarCheck, GraduationCap, Store, BarChart3];

export default function WebApplicationDevelopment() {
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
          <div className="mt-10 grid items-center gap-12 md:mt-14 lg:grid-cols-2 lg:gap-14">
            <div>
              <Eyebrow>{hero.eyebrow}</Eyebrow>
              <h1
                id="service-hero"
                className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-[#111111] sm:text-5xl xl:text-6xl"
              >
                Web Application Development Services <span className={serif}>for Modern Businesses</span>
              </h1>
              <div className={`mt-8 max-w-2xl space-y-4 ${body}`}>
                {hero.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <ProjectActions className="mt-10" />
            </div>
            <div className="mx-auto w-full max-w-2xl">
              <WebAppHeroVisual />
            </div>
          </div>
        </div>
      </section>

      <Section id="understanding" muted>
        <Reveal className="max-w-4xl">
          <h2 id="understanding" className={h2}>
            {understanding.heading}
          </h2>
          <p className="mt-8 text-xl font-medium leading-relaxed tracking-[-0.015em] text-[#111111] sm:text-2xl">
            {understanding.definition}
          </p>
        </Reveal>
        <Reveal className={`mt-8 grid gap-5 md:grid-cols-2 md:gap-12 ${body}`}>
          {understanding.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </Reveal>

        <Reveal className="mt-12 md:mt-16">
          <div className="grid gap-6 md:grid-cols-2">
            {understanding.comparison.map((column, i) => (
              <article key={column.title} className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-7">
                {i === 0 ? <WebsitePreview /> : <WebAppPreview />}
                <h3 className={`mt-6 ${h3}`}>{column.title}</h3>
                <ul className="mt-4 space-y-3">
                  {column.points.map((point) => (
                    <li key={point} className={`flex gap-3 ${small}`}>
                      <span
                        aria-hidden="true"
                        className={`mt-3 h-1.5 w-1.5 shrink-0 rounded-full ${i === 0 ? "bg-[#888888]" : "bg-teal-600"}`}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className={`mt-6 max-w-3xl ${small}`}>{understanding.note}</p>
        </Reveal>
      </Section>

      <Section id="solutions">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-44">
              <h2 id="solutions" className={h2}>
                {solutions.heading}
              </h2>
              <p className={`mt-6 ${body}`}>{solutions.intro}</p>
              <p className={`mt-6 border-l-2 border-teal-500 pl-4 ${small}`}>{solutions.note}</p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7">
            <ul className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
              {solutions.items.map((item, i) => {
                const Icon = solutionIcons[i];
                return (
                  <li key={item.title} className="flex gap-5 py-6">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/15">
                      <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className={h3}>{item.title}</h3>
                      <p className={`mt-1.5 ${small}`}>{item.description}</p>
                    </div>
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
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {features.groups.map((group) => (
              <div key={group.label}>
                <p className="border-b border-[#111111] pb-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
                  {group.label}
                </p>
                <ul className="divide-y divide-[#d9dede]">
                  {group.items.map((item) => (
                    <li key={item.title} className="py-5">
                      <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]">
                        {item.title}
                      </h3>
                      <p className={`mt-1.5 ${small}`}>{item.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className={`mt-6 ${small}`}>{features.note}</p>
        </Reveal>
      </Section>

      <Section id="process">
        <SectionHeader id="process" heading={developmentProcess.heading} intro={developmentProcess.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {developmentProcess.items.map((item) => {
              const [number, ...rest] = item.title.split(". ");
              return (
                <li key={item.title} className="relative border-t border-[#d9dede] pt-6">
                  <span aria-hidden="true" className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-teal-600" />
                  <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]">
                    <span className="mb-2 block text-sm tabular-nums text-teal-700">{`${number}. `}</span>
                    {rest.join(". ")}
                  </h3>
                  <p className={`mt-2 ${small}`}>{item.description}</p>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </Section>

      <Section id="technology" muted>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <h2 id="technology" className={`${h2} lg:col-span-6`}>
            {technology.heading}
          </h2>
          <div className={`space-y-4 lg:col-span-6 ${body}`}>
            {technology.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-12 md:mt-16">
          <TechnologyList categories={technology.categories} />
        </Reveal>
      </Section>

      <Section id="audiences">
        <SectionHeader id="audiences" heading={audiences.heading} intro={audiences.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-x-14 gap-y-10 md:grid-cols-2">
            {audiences.items.map((item) => (
              <li key={item.title} className="border-l-2 border-teal-500 pl-6">
                <h3 className={h3}>{item.title}</h3>
                <p className={`mt-2 max-w-lg ${small}`}>{item.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="partnership" muted>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <h2 id="partnership" className={h2}>
              {partnership.heading}
            </h2>
            <div className={`mt-8 space-y-4 ${body}`}>
              {partnership.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <AppArchitectureDiagram />
          </Reveal>
        </div>
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {partnership.items.map((item) => (
              <li key={item.title} className="border-t border-[#111111] pt-5">
                <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]">{item.title}</h3>
                <p className={`mt-2 ${small}`}>{item.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="related">
        <SectionHeader id="related" heading={related.heading} />
        <Reveal className="mt-10 md:mt-14">
          <RelatedServices services={related.services} />
          <Link
            to="/services/"
            className={`mt-8 inline-flex items-center gap-2 rounded border-b border-[#111111] pb-1 font-semibold text-[#111111] transition-colors hover:border-teal-700 hover:text-teal-700 ${focusRing}`}
          >
            See the full Triserge Technologies services overview
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </Reveal>
      </Section>

      <Section id="faq" muted>
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <h2 id="faq" className={`${h2} text-center`}>
              {faqs.heading.replace(" —", "\u00a0—")}
            </h2>
          </Reveal>
          <Reveal className="mt-10 md:mt-14">
            <FaqAccordion items={faqs.items} />
          </Reveal>
        </div>
      </Section>

      <section aria-labelledby="service-cta" className="border-t border-[#E5E5E5] py-20 md:py-28">
        <div className={container}>
          <Reveal className="grid gap-10 rounded-3xl border border-teal-600/15 bg-[radial-gradient(ellipse_60%_90%_at_0%_0%,rgba(20,184,166,0.12),transparent_70%),linear-gradient(#f4f7f7,#f4f7f7)] px-6 py-12 sm:px-10 md:py-16 lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-14">
            <div>
              <Eyebrow>{closing.eyebrow}</Eyebrow>
              <h2 id="service-cta" className={h2}>
                {closing.heading}
              </h2>
            </div>
            <div>
              <div className={`space-y-3 ${body}`}>
                {closing.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <ProjectActions className="mt-8" />
            </div>
          </Reveal>
        </div>
      </section>
    </ServicePageShell>
  );
}
