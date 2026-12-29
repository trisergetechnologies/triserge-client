import { industryRoutes } from "../../pages/industries/industryRoutes";
import { serviceRoutes } from "../../pages/services/serviceRoutes";

export type ServiceMenuItem = {
  title: string;
  description: string;
  href: string;
};

export type ServiceMenuCategory = {
  id: string;
  label: string;
  items: ServiceMenuItem[];
  /** Set to false to hide the item count for this category. */
  showCount?: boolean;
};

export const SERVICES_OVERVIEW_HREF = "/services/";

export const SERVICES_MENU_INTRO = {
  title: "Services",
  description: "Explore our services and solutions across different categories.",
};

export const serviceMenuCategories: ServiceMenuCategory[] = [
  {
    id: "product-type",
    label: "Product Type",
    items: [
      {
        title: "Custom Software Development",
        description: "Custom software built around your workflows, requirements and business objectives.",
        href: serviceRoutes.customSoftware.path,
      },
      {
        title: "Web Application Development",
        description: "High-performance, scalable, and modern web applications tailored to your business needs.",
        href: serviceRoutes.webApplication.path,
      },
      {
        title: "Mobile App Development",
        description: "Cross-platform mobile apps with performance, scalability, and UX in mind.",
        href: serviceRoutes.mobileApp.path,
      },
      {
        title: "SaaS Development",
        description: "Scalable SaaS platforms that help businesses streamline operations and grow their digital products.",
        href: serviceRoutes.saas.path,
      },
      {
        title: "E-commerce Development",
        description: "Robust online stores with seamless checkout and scalable architecture.",
        href: serviceRoutes.ecommerce.path,
      },
      {
        title: "AI-Powered Solutions",
        description: "Custom AI tools, chatbots, and automation systems to streamline operations.",
        href: serviceRoutes.aiSolutions.path,
      },
    ],
  },
  {
    id: "industries",
    label: "Industries",
    items: [
      {
        title: "Education & EdTech",
        description: "Build learning platforms, education portals and digital systems that simplify teaching, learning and administration.",
        href: industryRoutes.education.path,
      },
      {
        title: "E-commerce & Retail",
        description: "Create online stores, commerce platforms and integrated systems to manage products, orders and customer experiences.",
        href: industryRoutes.retail.path,
      },
      {
        title: "On-Demand Services",
        description: "Develop service booking platforms, management dashboards and applications that connect customers with service providers.",
        href: industryRoutes.onDemand.path,
      },
      {
        title: "Startups & SaaS Businesses",
        description: "Digital products, MVPs and SaaS platforms for growing businesses.",
        href: industryRoutes.startups.path,
      },
      {
        title: "Professional Services",
        description: "Custom business applications and workflow solutions for professional organisations.",
        href: industryRoutes.professional.path,
      },
      {
        title: "Growing Businesses & Enterprises",
        description: "Scalable software and connected systems for expanding organisations.",
        href: industryRoutes.enterprise.path,
      },
    ],
  },
];

export const formatIndex = (value: number) => String(value).padStart(2, "0");

export const categoryCount = (category: ServiceMenuCategory) =>
  category.showCount === false || category.items.length === 0
    ? null
    : formatIndex(category.items.length);

export const menuFocusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600";
