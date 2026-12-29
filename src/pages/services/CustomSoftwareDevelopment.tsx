import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageSeo from "../../components/seo/PageSeo";
import CustomSoftwareVisual from "../../components/servicepage/CustomSoftwareVisual";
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
import {
  approach,
  audiences,
  challenges,
  closing,
  faqs,
  hero,
  partnership,
  related,
  seo,
  solutions,
  understanding,
} from "./customSoftwareContent";
import { serviceRoutes, SITE_URL } from "./serviceRoutes";

const service = serviceRoutes.customSoftware;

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

const index = (i: number) => String(i + 1).padStart(2, "0");

export default function CustomSoftwareDevelopment() {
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
          <div className="mt-10 grid items-center gap-12 md:mt-14 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Eyebrow>{hero.eyebrow}</Eyebrow>
              <h1
                id="service-hero"
                className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-[#111111] sm:text-5xl lg:text-6xl"
              >
                Custom Software Development Services <span className={serif}>for Your Business</span>
              </h1>
              <div className={`mt-8 max-w-2xl space-y-4 ${body}`}>
                {hero.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <ProjectActions className="mt-10" />
            </div>
            <div className="mx-auto w-full max-w-xl lg:col-span-5">
              <CustomSoftwareVisual />
            </div>
          </div>
        </div>
      </section>

      <Section id="understanding" muted>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <h2 id="understanding" className={h2}>
              {understanding.heading}
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-7">
            <p className="border-l-2 border-teal-500 pl-6 text-xl font-medium leading-relaxed tracking-[-0.015em] text-[#111111] sm:text-2xl">
              {understanding.definition}
            </p>
            <div className={`mt-8 space-y-4 ${body}`}>
              {understanding.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14 md:mt-20">
          <div className="grid overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white md:grid-cols-2">
            {understanding.comparison.map((column, i) => (
              <div
                key={column.title}
                className={`p-7 sm:p-10 ${i === 1 ? "border-t border-[#E5E5E5] md:border-l md:border-t-0" : ""}`}
              >
                <h3 className={h3}>{column.title}</h3>
                <ul className="mt-6 space-y-4">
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
          </div>
          <p className={`mt-6 max-w-3xl ${small}`}>{understanding.note}</p>
        </Reveal>
      </Section>

      <Section id="solutions">
        <SectionHeader id="solutions" heading={solutions.heading} intro={solutions.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-x-14 md:grid-cols-2">
            {solutions.items.map((item, i) => (
              <li key={item.title} className="flex gap-5 border-t border-[#E5E5E5] py-7">
                <span aria-hidden="true" className="pt-1.5 text-xs font-semibold tabular-nums tracking-[0.12em] text-teal-700">
                  {index(i)}
                </span>
                <div>
                  <h3 className={h3}>{item.title}</h3>
                  <p className={`mt-2 ${small}`}>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className={`border-t border-[#E5E5E5] pt-6 ${small}`}>{solutions.note}</p>
        </Reveal>
      </Section>

      <Section id="challenges" muted>
        <SectionHeader id="challenges" heading={challenges.heading} intro={challenges.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="border-t border-[#d9dede]">
            {challenges.items.map((item) => (
              <li
                key={item.title}
                className="grid gap-3 border-b border-[#d9dede] py-6 md:grid-cols-[minmax(0,5fr)_auto_minmax(0,7fr)] md:items-baseline md:gap-8"
              >
                <h3 className={h3}>{item.title}</h3>
                <ArrowRight aria-hidden="true" className="hidden h-4 w-4 self-center text-teal-600 md:block" />
                <p className={small}>{item.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="approach">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-44">
              <h2 id="approach" className={h2}>
                {approach.heading}
              </h2>
              <p className={`mt-6 ${body}`}>{approach.intro}</p>
            </Reveal>
          </div>
          <ol className="lg:col-span-7">
            {approach.items.map((item, i) => {
              const [number, ...rest] = item.title.split(". ");
              return (
                <li key={item.title} className="relative pb-10 pl-10 last:pb-0">
                  {i < approach.items.length - 1 && (
                    <span aria-hidden="true" className="absolute -bottom-1.5 left-[7px] top-[21px] w-px bg-[#dfe5e5]" />
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-teal-600 bg-white"
                  />
                  <Reveal>
                    <h3 className={h3}>
                      <span className="tabular-nums text-teal-700">{`${number}. `}</span>
                      {rest.join(". ")}
                    </h3>
                    <p className={`mt-2 max-w-xl ${small}`}>{item.description}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </Section>

      <Section id="audiences" muted>
        <SectionHeader id="audiences" heading={audiences.heading} intro={audiences.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.items.map((item) => (
              <li key={item.title} className="border-t-2 border-[#111111] pt-6">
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
            <ul className="grid gap-8 rounded-2xl border border-[#E5E5E5] bg-[#fafafa] p-7 sm:grid-cols-2 sm:p-10">
              {partnership.items.map((item) => (
                <li key={item.title}>
                  <span aria-hidden="true" className="mb-4 block h-0.5 w-8 bg-teal-600" />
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
            View all Triserge Technologies services
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </Reveal>
      </Section>

      <Section id="faq">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <h2 id="faq" className={`${h2} lg:text-4xl`}>
              {faqs.heading.replace(" —", "\u00a0—")}
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8">
            <FaqAccordion items={faqs.items} />
          </Reveal>
        </div>
      </Section>

      <section aria-labelledby="service-cta" className="pb-20 md:pb-28">
        <div className={container}>
          <Reveal className="rounded-3xl border border-teal-600/15 bg-[radial-gradient(ellipse_70%_80%_at_50%_0%,rgba(20,184,166,0.12),transparent_70%),linear-gradient(#f4f7f7,#f4f7f7)] px-6 py-14 text-center sm:px-10 md:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">{closing.eyebrow}</p>
            <h2 id="service-cta" className={`mx-auto mt-6 max-w-3xl ${h2}`}>
              {closing.heading}
            </h2>
            <div className={`mx-auto mt-6 max-w-2xl space-y-3 ${body}`}>
              {closing.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <ProjectActions className="mt-10 justify-center" />
          </Reveal>
        </div>
      </section>
    </ServicePageShell>
  );
}
