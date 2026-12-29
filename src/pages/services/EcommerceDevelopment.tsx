import {
  ArrowUpRight,
  Building2,
  Factory,
  LayoutGrid,
  MessagesSquare,
  Network,
  RefreshCw,
  Rocket,
  ShoppingCart,
  Smartphone,
  SlidersHorizontal,
  Store,
  Tag,
  TrendingUp,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageSeo from "../../components/seo/PageSeo";
import {
  ApproachDiagram,
  CheckoutPreview,
  EcommerceHeroVisual,
  OrdersPreview,
} from "../../components/servicepage/EcommerceVisuals";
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
import { body, CONTACT_HREF, container, focusRing, h2, h3, serif, small } from "../../components/servicepage/styles";
import TechnologyList from "../../components/servicepage/TechnologyList";
import {
  audiences,
  closing,
  ctaLabel,
  developmentProcess,
  faqs,
  features,
  hero,
  partnership,
  related,
  seo,
  solutions,
  technology,
  understanding,
} from "./ecommerceContent";
import { serviceRoutes, SITE_URL } from "./serviceRoutes";

const service = serviceRoutes.ecommerce;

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

const solutionIcons = [ShoppingCart, Building2, Store, Network, Tag, RefreshCw, LayoutGrid, SlidersHorizontal];
const audienceIcons = [Rocket, Users, Factory, TrendingUp];
const featurePreviews = [CheckoutPreview, OrdersPreview];

const textLink = `rounded font-medium text-teal-700 underline decoration-teal-600/40 underline-offset-4 hover:decoration-teal-700 ${focusRing}`;
const itemTitle = "text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]";

function Heading({ text }: { text: string }) {
  return text.split(/(E-commerce)/).map((part, i) =>
    part === "E-commerce" ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export default function EcommerceDevelopment() {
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
                className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-[#111111] sm:text-5xl xl:text-6xl"
              >
                <span className="whitespace-nowrap">E-commerce</span> Development Services <span className={serif}>for Growing Businesses</span>
              </h1>
              <div className={`mt-8 max-w-2xl space-y-4 ${body}`}>
                {hero.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <ProjectActions className="mt-10" primaryLabel={ctaLabel} />
            </div>
            <div className="mx-auto w-full max-w-2xl lg:col-span-6 lg:max-w-none">
              <EcommerceHeroVisual />
            </div>
          </div>
        </div>
      </section>

      <Section id="understanding" muted>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 id="understanding" className={h2}>
              <Heading text={understanding.heading} />
            </h2>
          </div>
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
          <div className="grid overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white md:grid-cols-2">
            {understanding.comparison.map((column, i) => (
              <div
                key={column.title}
                className={`p-6 sm:p-8 lg:p-10 ${i === 1 ? "border-t border-[#E5E5E5] md:border-l md:border-t-0" : ""}`}
              >
                <h3 className={h3}><Heading text={column.title} /></h3>
                <ul className="mt-5 divide-y divide-[#eef1f1]">
                  {column.points.map((point) => (
                    <li key={point} className={`flex gap-3 py-3 ${small}`}>
                      <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className={`mt-6 max-w-3xl border-l-2 border-teal-500 pl-4 ${small}`}>{understanding.note}</p>
        </Reveal>
      </Section>

      <Section id="solutions">
        <SectionHeader id="solutions" heading={solutions.heading} intro={solutions.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-x-12 gap-y-9 md:grid-cols-2">
            {solutions.items.map((item, i) => {
              const Icon = solutionIcons[i];
              return (
                <li key={item.title} className="flex gap-4 sm:gap-5">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className={h3}><Heading text={item.title} /></h3>
                    <p className={`mt-2 ${small}`}>{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className={`mt-12 border-t border-[#E5E5E5] pt-6 ${small}`}>{solutions.note}</p>
        </Reveal>
      </Section>

      <Section id="features" muted>
        <SectionHeader id="features" heading={features.heading} intro={features.intro} />
        <div className="mt-12 grid gap-14 md:mt-16 lg:grid-cols-2 lg:gap-12">
          {features.groups.map((group, i) => {
            const Preview = featurePreviews[i];
            return (
              <Reveal key={group.label} className="flex flex-col" delay={i * 0.08}>
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">{group.label}</p>
                <div className="grid lg:min-h-[280px]">
                  <Preview />
                </div>
                <ul className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {group.items.map((item) => (
                    <li key={item.title}>
                      <h3 className={itemTitle}><Heading text={item.title} /></h3>
                      <p className={`mt-1.5 ${small}`}>{item.description}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
        <p className={`mt-12 border-t border-[#d9dede] pt-6 ${small}`}>{features.note}</p>
      </Section>

      <Section id="process">
        <SectionHeader id="process" heading={developmentProcess.heading} intro={developmentProcess.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ol>
            {developmentProcess.items.map((item, i) => {
              const [number, ...rest] = item.title.split(". ");
              const last = i === developmentProcess.items.length - 1;
              return (
                <li
                  key={item.title}
                  className="relative grid gap-2 pb-9 last:pb-0 md:grid-cols-2 md:items-start md:gap-8"
                >
                  {!last && (
                    <span aria-hidden="true" className="absolute bottom-0 left-5 top-10 w-px bg-[#d9e0e0] sm:left-6 sm:top-12" />
                  )}
                  <h3 className="flex items-start gap-5 sm:gap-8">
                    <span
                      className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm font-semibold tabular-nums sm:h-12 sm:w-12 ${
                        last ? "border-teal-700 bg-teal-700 text-white" : "border-[#cfd6d6] bg-white text-teal-700"
                      }`}
                    >
                      {number}
                      <span className="sr-only">. </span>
                    </span>
                    <span className={`pt-2 sm:pt-2.5 ${h3}`}>{rest.join(". ")}</span>
                  </h3>
                  <p className={`pl-15 sm:pl-20 md:pl-0 md:pt-2.5 ${small}`}>{item.description}</p>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </Section>

      <Section id="technology" muted>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <h2 id="technology" className={`${h2} lg:col-span-6`}>
            <Heading text={technology.heading} />
          </h2>
          <div className={`space-y-4 lg:col-span-6 ${body}`}>
            {technology.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-5 lg:grid-cols-3">
            {technology.approaches.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-6 rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:grid-cols-[240px_1fr] sm:items-center lg:grid-cols-1 lg:content-start lg:items-start xl:p-7"
              >
                <ApproachDiagram index={i} />
                <div>
                  <h3 className={h3}><Heading text={item.title} /></h3>
                  <p className={`mt-2 ${small}`}>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="mt-12 md:mt-16">
          <TechnologyList categories={technology.categories} />
        </Reveal>
      </Section>

      <Section id="audiences">
        <SectionHeader id="audiences" heading={audiences.heading} intro={audiences.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#E5E5E5] md:grid-cols-2">
            {audiences.items.map((item, i) => {
              const Icon = audienceIcons[i];
              return (
                <li key={item.title} className="bg-white p-6 sm:p-8 lg:p-10">
                  <Icon aria-hidden="true" className="mb-5 h-6 w-6 text-teal-700" />
                  <h3 className={h3}><Heading text={item.title} /></h3>
                  <p className={`mt-2 max-w-lg ${small}`}>{item.description}</p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Section>

      <Section id="partnership" muted>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <h2 id="partnership" className={h2}>
              <Heading text={partnership.heading} />
            </h2>
            <div className={`mt-8 space-y-4 ${body}`}>
              {partnership.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <p className={`mt-6 flex gap-3 ${small}`}>
              <Smartphone aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-teal-700" />
              <span>
                If your store also needs a dedicated mobile experience, see our{" "}
                <Link to={serviceRoutes.mobileApp.path} className={textLink}>
                  mobile app development services
                </Link>
                .
              </span>
            </p>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {partnership.items.map((item) => (
                <li key={item.title} className="border-t border-[#111111] pt-5">
                  <h3 className={h3}><Heading text={item.title} /></h3>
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

      <Section id="faq" muted>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5 xl:col-span-4">
            <Reveal className="lg:sticky lg:top-44">
              <h2 id="faq" className={`${h2} lg:text-4xl`}>
                <Heading text={faqs.heading.replace(" —", "\u00a0—")} />
              </h2>
              <Link
                to={CONTACT_HREF}
                className={`mt-8 inline-flex items-center gap-2 rounded font-semibold text-teal-700 underline-offset-4 hover:underline ${focusRing}`}
              >
                <MessagesSquare aria-hidden="true" className="h-4 w-4" />
                Ask about your online store
              </Link>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7 xl:col-span-8">
            <FaqAccordion items={faqs.items} />
          </Reveal>
        </div>
      </Section>

      <section aria-labelledby="service-cta" className="border-t border-[#E5E5E5] bg-white py-20 md:py-28">
        <div className={container}>
          <Reveal className="grid gap-8 rounded-3xl border border-teal-600/15 bg-[#f4f7f7] px-6 py-12 sm:px-10 md:py-16 lg:grid-cols-12 lg:gap-14 lg:px-14">
            <div className="lg:col-span-6">
              <Eyebrow>{closing.eyebrow}</Eyebrow>
              <h2 id="service-cta" className={h2}>
                <Heading text={closing.heading} />
              </h2>
            </div>
            <div className="lg:col-span-6 lg:self-end">
              <div className={`space-y-3 ${body}`}>
                {closing.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <ProjectActions className="mt-8" primaryLabel={ctaLabel} />
            </div>
          </Reveal>
        </div>
      </section>
    </ServicePageShell>
  );
}
