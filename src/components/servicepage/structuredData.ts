import { SITE_URL } from "../../pages/services/serviceRoutes";
import type { Faq } from "./FaqAccordion";
import type { Crumb } from "./ServicePageParts";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const organization = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Triserge Technologies",
  legalName: "Triserge Technologies Private Limited",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/logo/Triserge_Logo.png`,
  email: "trisergeofficial@gmail.com",
  telephone: "+91-8800198276",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No. 158, Gyan Khand II, Indirapuram",
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.linkedin.com/company/triserge-technologies/",
    "https://www.instagram.com/triserge_technologies/",
  ],
};

type ServiceSchema = {
  name: string;
  description: string;
  path: string;
  offerings: { title: string; description: string }[];
  audiences: string[];
  breadcrumbs: Crumb[];
  faqs: Faq[];
};

export function buildServiceSchema({ name, description, path, offerings, audiences, breadcrumbs, faqs }: ServiceSchema) {
  const url = `${SITE_URL}${path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        serviceType: name,
        description,
        url,
        provider: { "@id": ORGANIZATION_ID },
        audience: audiences.map((audienceType) => ({ "@type": "BusinessAudience", audienceType })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${name} Solutions`,
          itemListElement: offerings.map((offering) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: offering.title, description: offering.description },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.label,
          item: `${SITE_URL}${crumb.href}`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}
