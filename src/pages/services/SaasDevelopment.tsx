import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageSeo from "../../components/seo/PageSeo";
import FaqAccordion from "../../components/servicepage/FaqAccordion";
import RelatedServices from "../../components/servicepage/RelatedServices";
import { SaasHeroVisual, TenantDiagram } from "../../components/servicepage/SaasVisuals";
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
  audiences,
  closing,
  ctaLabel,
  developmentProcess,
  faqs,
  features,
  hero,
  mvp,
  partnership,
  related,
  seo,
  solutions,
  technology,
  understanding,
} from "./saasContent";
import { serviceRoutes, SITE_URL } from "./serviceRoutes";

const service = serviceRoutes.saas;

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

const textLink = `rounded font-medium text-teal-700 underline decoration-teal-600/40 underline-offset-4 hover:decoration-teal-700 ${focusRing}`;

function StageTitle({ title }: { title: string }) {
  const [number, ...rest] = title.split(". ");
  return (
    <>
      <span className="tabular-nums text-teal-700">{`${number}. `}</span>
      {rest.join(". ")}
    </>
  );
}

export default function SaasDevelopment() {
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
          <div className="mt-10 md:mt-14">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1
              id="service-hero"
              className="max-w-5xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-[#111111] sm:text-5xl lg:text-6xl"
            >
              SaaS Development Services{" "}
              <span className={`block ${serif}`}>for Building Scalable Software Products</span>
            </h1>
          </div>
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className={`space-y-4 ${body}`}>
                {hero.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <ProjectActions className="mt-10" primaryLabel={ctaLabel} />
            </div>
            <div className="mx-auto w-full max-w-2xl lg:col-span-6 lg:max-w-none">
              <SaasHeroVisual />
            </div>
          </div>
        </div>
      </section>

      <Section id="understanding" muted>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <h2 id="understanding" className={h2}>
              {understanding.heading}
            </h2>
            <p className="mt-8 text-xl font-medium leading-relaxed tracking-[-0.015em] text-[#111111] sm:text-2xl">
              {understanding.definition}
            </p>
            <div className={`mt-6 space-y-4 ${body}`}>
              {understanding.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </Reveal>
          <Reveal className="space-y-5 lg:col-span-6" delay={0.1}>
            {understanding.comparison.map((column, i) => (
              <div
                key={column.title}
                className={`rounded-2xl border bg-white p-6 sm:p-8 ${i === 1 ? "border-teal-600/30" : "border-[#E5E5E5]"}`}
              >
                <h3 className={h3}>{column.title}</h3>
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
              </div>
            ))}
            <p className={`border-l-2 border-teal-500 pl-4 ${small}`}>
              SaaS describes how software is delivered and offered as a service. A{" "}
              <Link to={serviceRoutes.webApplication.path} className={textLink}>
                web application
              </Link>{" "}
              can be part of a SaaS product, but not every web application is SaaS.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section id="solutions">
        <SectionHeader id="solutions" heading={solutions.heading} intro={solutions.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid overflow-hidden rounded-2xl border-l border-t border-[#E5E5E5] sm:grid-cols-2 lg:grid-cols-4">
            {solutions.items.map((item) => (
              <li key={item.title} className="border-b border-r border-[#E5E5E5] p-6 sm:p-7">
                <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]">{item.title}</h3>
                <p className={`mt-2 ${small}`}>{item.description}</p>
              </li>
            ))}
          </ul>
          <p className={`mt-6 ${small}`}>{solutions.note}</p>
        </Reveal>
      </Section>

      <Section id="features" muted>
        <SectionHeader id="features" heading={features.heading} intro={features.intro} />
        <div className="mt-12 space-y-10 md:mt-16">
          {features.groups.map((group) => (
            <Reveal key={group.label} className="grid gap-6 border-t border-[#111111] pt-6 lg:grid-cols-12 lg:gap-14">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700 lg:col-span-3 lg:pt-1.5">
                {group.label}
              </p>
              <ul className="grid content-start gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-9">
                {group.items.map((item) => {
                  const withDiagram = item.title === "Multi-Tenant Architecture";
                  return (
                    <li
                      key={item.title}
                      className={withDiagram ? "grid items-center gap-6 sm:col-span-2 sm:grid-cols-2 sm:gap-10" : ""}
                    >
                      <div>
                        <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]">
                          {item.title}
                        </h3>
                        <p className={`mt-1.5 ${small}`}>{item.description}</p>
                      </div>
                      {withDiagram && <TenantDiagram />}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
        <p className={`mt-10 ${small}`}>{features.note}</p>
      </Section>

      <Section id="mvp">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <h2 id="mvp" className={`${h2} lg:col-span-6`}>
            {mvp.heading}
          </h2>
          <div className={`space-y-4 lg:col-span-6 ${body}`}>
            {mvp.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-12 md:mt-16">
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {mvp.items.map((item, i) => (
              <li key={item.title}>
                <div aria-hidden="true" className="mb-5 h-1 overflow-hidden rounded-full bg-[#e6ebeb]">
                  <div className="h-full rounded-full bg-teal-600" style={{ width: `${(i + 1) * 25}%` }} />
                </div>
                <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]">
                  <StageTitle title={item.title} />
                </h3>
                <p className={`mt-2 ${small}`}>{item.description}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      <Section id="process" muted>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-44">
              <h2 id="process" className={h2}>
                {developmentProcess.heading}
              </h2>
              <p className={`mt-6 ${body}`}>{developmentProcess.intro}</p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7">
            <ol className="divide-y divide-[#E5E5E5] rounded-2xl border border-[#E5E5E5] bg-white px-6 sm:px-8">
              {developmentProcess.items.map((item) => (
                <li key={item.title} className="py-6">
                  <h3 className={h3}>
                    <StageTitle title={item.title} />
                  </h3>
                  <p className={`mt-2 ${small}`}>{item.description}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      <Section id="technology">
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

      <Section id="audiences" muted>
        <SectionHeader id="audiences" heading={audiences.heading} intro={audiences.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.items.map((item) => (
              <li key={item.title} className="border-l border-[#cfd6d6] pl-5">
                <h3 className={h3}>{item.title}</h3>
                <p className={`mt-3 ${small}`}>{item.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="partnership">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <h2 id="partnership" className={h2}>
              {partnership.heading}
            </h2>
            <div className={`mt-8 space-y-4 ${body}`}>
              {partnership.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6" delay={0.1}>
            <ul className="space-y-8">
              {partnership.items.map((item) => (
                <li key={item.title} className="border-l-2 border-teal-500 pl-6">
                  <h3 className={h3}>{item.title}</h3>
                  <p className={`mt-2 ${small}`}>{item.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section id="related" muted>
        <SectionHeader id="related" heading={related.heading} />
        <Reveal className="mt-10 md:mt-14">
          <RelatedServices services={related.services} />
          <Link
            to="/services/"
            className={`mt-8 inline-flex items-center gap-2 rounded border-b border-[#111111] pb-1 font-semibold text-[#111111] transition-colors hover:border-teal-700 hover:text-teal-700 ${focusRing}`}
          >
            Explore the complete services overview
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </Reveal>
      </Section>

      <Section id="faq">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <h2 id="faq" className={h2}>
              {faqs.heading.replace(" —", "\u00a0—")}
            </h2>
          </Reveal>
          <Reveal className="mt-10 md:mt-14">
            <FaqAccordion items={faqs.items} />
          </Reveal>
        </div>
      </Section>

      <section aria-labelledby="service-cta" className="pb-20 md:pb-28">
        <div className={container}>
          <Reveal className="rounded-3xl border border-teal-600/15 bg-[radial-gradient(ellipse_60%_90%_at_100%_0%,rgba(20,184,166,0.12),transparent_70%),linear-gradient(#f4f7f7,#f4f7f7)] px-6 py-12 sm:px-10 md:py-16 lg:px-14">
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
              <ProjectActions className="mt-10" primaryLabel={ctaLabel} />
            </div>
          </Reveal>
        </div>
      </section>
    </ServicePageShell>
  );
}
