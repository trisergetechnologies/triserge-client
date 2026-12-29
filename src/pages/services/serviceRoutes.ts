export const SITE_URL = "https://triserge.com";

export type ServiceRoute = {
  title: string;
  path: string;
  description: string;
  /** Enable only once the page component is registered in App.tsx. */
  available: boolean;
};

export const serviceRoutes = {
  customSoftware: {
    title: "Custom Software Development",
    path: "/services/product-type/custom-software-development/",
    description: "Business applications and digital platforms built around your requirements and workflows.",
    available: true,
  },
  webApplication: {
    title: "Web Application Development",
    path: "/services/product-type/web-application-development/",
    description: "Browser-based applications for customers, teams and business operations.",
    available: true,
  },
  mobileApp: {
    title: "Mobile App Development",
    path: "/services/product-type/mobile-app-development/",
    description: "Mobile applications that bring your services and workflows to users on the move.",
    available: true,
  },
  saas: {
    title: "SaaS Development",
    path: "/services/product-type/saas-development/",
    description: "Subscription-based software products planned for multiple users and ongoing growth.",
    available: true,
  },
  ecommerce: {
    title: "E-commerce Development",
    path: "/services/product-type/ecommerce-development/",
    description: "Online stores and commerce systems for selling and managing products digitally.",
    available: true,
  },
  aiSolutions: {
    title: "AI-Powered Solutions",
    path: "/services/product-type/ai-powered-solutions/",
    description: "AI tools, chatbots and automation integrated into your business processes.",
    available: true,
  },
} satisfies Record<string, ServiceRoute>;

export type ServiceKey = keyof typeof serviceRoutes;
