import {
  ArrowUpRight,
  BarChart3,
  Bell,
  BookOpen,
  Building2,
  CalendarClock,
  CreditCard,
  KeyRound,
  LayoutPanelLeft,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Rocket,
  Server,
  ShoppingBag,
  Smartphone,
  Upload,
  UserCog,
  Users,
  Zap,
} from "lucide-react";
import { SiAndroid, SiApple } from "react-icons/si";
import { Link } from "react-router-dom";
import PageSeo from "../../components/seo/PageSeo";
import FaqAccordion from "../../components/servicepage/FaqAccordion";
import { MobileHeroVisual, MobileJourney } from "../../components/servicepage/MobileAppVisuals";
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
  audiences,
  closing,
  developmentProcess,
  faqs,
  features,
  hero,
  partnership,
  platforms,
  related,
  seo,
  solutions,
  technology,
  understanding,
} from "./mobileAppContent";
import { serviceRoutes, SITE_URL } from "./serviceRoutes";

const service = serviceRoutes.mobileApp;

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

const solutionIcons = [Building2, Smartphone, Zap, ShoppingBag, BookOpen, CalendarClock, Users, Rocket];
const featureIcons = [KeyRound, UserCog, Bell, Server, CreditCard, MapPin, MessageCircle, Upload, LayoutPanelLeft, BarChart3];
const platformIcons = [[SiAndroid], [SiApple], [SiAndroid, SiApple]];

export default function MobileAppDevelopment() {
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
                Mobile App Development Services <span className={serif}>for Businesses and Startups</span>
              </h1>
              <div className={`mt-8 max-w-2xl space-y-4 ${body}`}>
                {hero.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <ProjectActions className="mt-10" />
            </div>
            <div className="mx-auto w-full max-w-xl lg:col-span-5">
              <MobileHeroVisual />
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
          <ul className="grid overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white md:grid-cols-3">
            {understanding.approaches.map((item, i) => (
              <li
                key={item.title}
                className={`p-7 sm:p-8 ${i > 0 ? "border-t border-[#E5E5E5] md:border-l md:border-t-0" : ""}`}
              >
                <span aria-hidden="true" className="mb-5 block h-0.5 w-8 bg-teal-600" />
                <h3 className={h3}>{item.title}</h3>
                <p className={`mt-3 ${small}`}>{item.description}</p>
              </li>
            ))}
          </ul>
          <p className={`mt-6 max-w-3xl ${small}`}>{understanding.note}</p>
        </Reveal>
      </Section>

      <Section id="solutions">
        <SectionHeader id="solutions" heading={solutions.heading} intro={solutions.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {solutions.items.map((item, i) => {
              const Icon = solutionIcons[i];
              return (
                <li key={item.title}>
                  <Icon aria-hidden="true" className="h-6 w-6 text-teal-700" strokeWidth={1.75} />
                  <h3 className="mt-4 text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]">
                    {item.title}
                  </h3>
                  <p className={`mt-2 ${small}`}>{item.description}</p>
                </li>
              );
            })}
          </ul>
          <p className={`mt-12 border-t border-[#E5E5E5] pt-6 ${small}`}>{solutions.note}</p>
        </Reveal>
      </Section>

      <Section id="features" muted>
        <SectionHeader id="features" heading={features.heading} intro={features.intro} />
        <Reveal className="mx-auto mt-12 max-w-4xl md:mt-16">
          <MobileJourney />
        </Reveal>
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-x-14 md:grid-cols-2">
            {features.items.map((item, i) => {
              const Icon = featureIcons[i];
              return (
                <li key={item.title} className="flex gap-4 border-t border-[#d9dede] py-6">
                  <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" strokeWidth={1.75} />
                  <div>
                    <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] text-[#111111]">
                      {item.title}
                    </h3>
                    <p className={`mt-1.5 ${small}`}>{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className={`border-t border-[#d9dede] pt-6 ${small}`}>{features.note}</p>
        </Reveal>
      </Section>

      <Section id="process">
        <SectionHeader id="process" heading={developmentProcess.heading} intro={developmentProcess.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ol className="border-t border-[#111111]">
            {developmentProcess.items.map((item) => {
              const [number, ...rest] = item.title.split(". ");
              return (
                <li
                  key={item.title}
                  className="grid gap-2 border-b border-[#E5E5E5] py-6 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <h3 className={`${h3} md:col-span-5`}>
                    <span className="tabular-nums text-teal-700">{`${number}. `}</span>
                    {rest.join(". ")}
                  </h3>
                  <p className={`${small} md:col-span-7`}>{item.description}</p>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </Section>

      <Section id="platforms" muted>
        <SectionHeader id="platforms" heading={platforms.heading} intro={platforms.intro} />
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-8 md:grid-cols-3">
            {platforms.items.map((item, i) => (
              <li key={item.title} className="border-t-2 border-[#111111] pt-6">
                <div aria-hidden="true" className="mb-4 flex gap-2 text-[#111111]">
                  {platformIcons[i].map((Icon, n) => (
                    <Icon key={n} className="h-5 w-5" />
                  ))}
                </div>
                <h3 className={h3}>{item.title}</h3>
                <p className={`mt-2 ${small}`}>{item.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white">
            <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs leading-5 sm:text-[0.95rem] sm:leading-6">
              <caption className="sr-only">{platforms.table.caption}</caption>
              <thead className="bg-[#111111] text-white">
                <tr>
                  {platforms.table.headers.map((header) => (
                    <th key={header} scope="col" className="bg-[#111111] px-3 py-4 font-semibold sm:px-6">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {platforms.table.rows.map(([label, native, cross]) => (
                  <tr key={label} className="align-top [&>*]:border-t [&>*]:border-[#E5E5E5] first:[&>*]:border-t-0">
                    <th scope="row" className="px-3 py-4 font-semibold text-[#111111] sm:px-6">
                      {label}
                    </th>
                    <td className="px-3 py-4 text-[#555555] sm:px-6">{native}</td>
                    <td className="px-3 py-4 text-[#555555] sm:px-6">{cross}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={`mt-5 max-w-3xl ${small}`}>{platforms.note}</p>
        </Reveal>
      </Section>

      <Section id="technology">
        <SectionHeader id="technology" heading={technology.heading} intro={technology.intro} />
        <Reveal className="mt-12 md:mt-16">
          <TechnologyList categories={technology.categories} />
        </Reveal>
      </Section>

      <Section id="audiences" muted>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <h2 id="audiences" className={h2}>
              {audiences.heading}
            </h2>
            <p className={`mt-6 ${body}`}>{audiences.intro}</p>
          </Reveal>
          <Reveal className="lg:col-span-7">
            <ul className="divide-y divide-[#d9dede] border-y border-[#d9dede]">
              {audiences.items.map((item) => (
                <li key={item.title} className="grid gap-2 py-6 sm:grid-cols-2 sm:gap-8">
                  <h3 className={h3}>{item.title}</h3>
                  <p className={small}>{item.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section id="partnership">
        <Reveal className="max-w-4xl">
          <h2 id="partnership" className={h2}>
            {partnership.heading}
          </h2>
          <div className={`mt-8 space-y-4 ${body}`}>
            {partnership.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-x-14 gap-y-10 md:grid-cols-2">
            {partnership.items.map((item) => (
              <li key={item.title} className="flex gap-5">
                <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-teal-600" />
                <div>
                  <h3 className={h3}>{item.title}</h3>
                  <p className={`mt-2 ${small}`}>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="related" muted>
        <SectionHeader id="related" heading={related.heading} />
        <Reveal className="mt-10 md:mt-14">
          <RelatedServices services={related.services} />
          <Link
            to="/services/"
            className={`mt-8 inline-flex items-center gap-2 rounded border-b border-[#111111] pb-1 font-semibold text-[#111111] transition-colors hover:border-teal-700 hover:text-teal-700 ${focusRing}`}
          >
            Browse all software development services
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </Reveal>
      </Section>

      <Section id="faq">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-44">
              <h2 id="faq" className={`${h2} lg:text-4xl`}>
                {faqs.heading.replace(" —", "\u00a0—")}
              </h2>
              <Link
                to="/contact"
                className={`mt-8 inline-flex items-center gap-2 rounded font-semibold text-teal-700 underline-offset-4 hover:underline ${focusRing}`}
              >
                <MessagesSquare aria-hidden="true" className="h-4 w-4" />
                Ask about your mobile app project
              </Link>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-8">
            <FaqAccordion items={faqs.items} />
          </Reveal>
        </div>
      </Section>

      <section aria-labelledby="service-cta" className="border-t border-[#E5E5E5] bg-[#f4f7f7] py-20 md:py-28">
        <div className={container}>
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">{closing.eyebrow}</p>
            <h2 id="service-cta" className={`mt-6 ${h2}`}>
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
